import * as signalR from '@microsoft/signalr';
import {
  SignalRConfig,
  ChatMessage,
  User,
  SendMessagePayload,
  //   TypingNotification
} from '../types/signalr.types';

export class TicketSignalRService {
  private connection: signalR.HubConnection | null = null;
  private config: SignalRConfig;
  private isConnecting: boolean = false;
  private reconnectAttempts: number = 0;
  private maxReconnectAttempts: number = 5;
  private messageQueue: Array<{ method: string, args: any[] }> = [];

  constructor(config: SignalRConfig) {
    this.config = config;
    this.initializeConnection();
  }

  private getHubUrl(): string {
    const baseUrl = this.config.baseUrl;
    const domainName = encodeURIComponent(this.config.domainName);
    return `${baseUrl}/hubs/chat?x-domain=${domainName}`;
  }

  private initializeConnection(): void {
    const hubUrl = this.getHubUrl();
    console.log('==== SignalR Connection Config ====');
    console.log('Hub URL:', hubUrl);
    console.log('Domain:', this.config.domainName);
    console.log('Has Token:', !!this.config.accessToken);
    console.log('===================================');

    const builder = new signalR.HubConnectionBuilder()
      .withUrl(hubUrl, {
        accessTokenFactory: this.config.accessToken
          ? () => {
              console.log('Providing access token to SignalR');
              return this.config.accessToken!;
            }
          : undefined,
        headers: {
          'x-domain': this.config.domainName,
        },
        skipNegotiation: false,
      })
      .withAutomaticReconnect({
        nextRetryDelayInMilliseconds: retryContext => {
          // Exponential backoff: 0, 2s, 5s, 10s, 30s
          const delays = [0, 2000, 5000, 10000, 30000];
          return delays[retryContext.previousRetryCount] || 30000;
        }
      })
      .configureLogging(signalR.LogLevel.Error); // Reduce log noise

    this.connection = builder.build();
    this.setupConnectionHandlers();
  }

  private setupConnectionHandlers(): void {
    if (!this.connection) return;

    this.connection.onreconnecting(error => {
      console.log('SignalR reconnecting:', error);
    });

    this.connection.onreconnected(connectionId => {
      console.log('SignalR reconnected:', connectionId);
      this.flushMessageQueue();
    });

    this.connection.onclose(error => {
      console.log('SignalR connection closed:', error);
    });
  }

  public async startConnection(): Promise<void> {
    if (!this.connection) {
      throw new Error('Connection not initialized');
    }

    if (this.isConnecting || this.connection.state === signalR.HubConnectionState.Connected) {
      console.log('Connection already active or connecting, skipping...');
      return;
    }

    if (this.connection.state === signalR.HubConnectionState.Connecting) {
      console.log('Connection attempt already in progress, skipping...');
      return;
    }

    this.isConnecting = true;

    try {
      await this.connection.start();
      console.log('✅ SignalR Connected! Connection ID:', this.connection.connectionId);
      this.reconnectAttempts = 0;

      // Listen for "Notify" messages on connection (as per backend spec)
      this.setupDefaultListeners();

    } catch (err) {
      console.error('❌ SignalR Connection Failed:', err);

      // Check for common errors
      if (err instanceof Error) {
        if (err.message.includes('Failed to fetch')) {
          console.error('Network Error: Cannot reach the server. Check:');
          console.error('1. Is the backend server running?');
          console.error('2. Is the URL correct?', this.getHubUrl());
          console.error('3. CORS configured on backend?');
          console.error('4. Is your auth token valid?');
        }
      }

      this.reconnectAttempts++;

      // Don't manually retry - let withAutomaticReconnect handle it
      // Manual retries were creating multiple connection instances
      throw err;
    } finally {
      this.isConnecting = false;
    }
  }

  private setupDefaultListeners(): void {
    if (!this.connection) return;

    // Listen for "Notify" messages (as per backend spec - returns current users)
    this.connection.on('Notify', (data: any) => {
      console.log('Notify received:', data);
      // This will be handled by the component's listener
    });
  }

  public async stopConnection(): Promise<void> {
    if (this.connection) {
      this.messageQueue = [];
      await this.connection.stop();
      console.log('SignalR Disconnected');
    }
  }

  // ========== LISTENERS (Matching backend spec) ==========
  public onNotify(callback: (currentUsers: User[]) => void): void {
    if (this.connection) {
      // According to backend spec, "Notify" returns current users
      this.connection.on('Notify', callback);
    }
  }

  public onOnlineUsers(callback: (users: User[]) => void): void {
    if (this.connection) {
      this.connection.on('OnlineUsers', callback);
    }
  }

  public onReceiveMessageList(callback: (messages: ChatMessage[]) => void): void {
    if (this.connection) {
      this.connection.on('ReceiveMessageList', callback);
    }
  }

  public onReceiveNewMessage(callback: (message: ChatMessage) => void): void {
    if (this.connection) {
      this.connection.on('ReceiveNewMessage', callback);
    }
  }

  public onNotifyTypingToUser(callback: (senderUserId: string) => void): void {
    if (this.connection) {
      // According to backend spec, "NotifyTypingToUser" returns senderUserId
      this.connection.on('NotifyTypingToUser', callback);
    }
  }

  // ========== INVOKE METHODS (Matching backend spec) ==========
  public async loadMessages(recipientId: string, page: number = 1): Promise<void> {
    // According to backend spec: LoadMessages(recipientId, page)
    return await this.invoke('LoadMessages', recipientId, page);
  }

  public async sendMessage(payload: SendMessagePayload): Promise<void> {
    // According to backend spec: SendMessage({ receiverId, content, isRead, ticketId })
    console.log("SENDING MESSAGE TO THE SERVER : ",payload);
    return await this.invoke('SendMessage', payload);
  }

  public async notifyTyping(recipientId: string): Promise<void> {
    // According to backend spec: NotifyTyping(recipientId)
    return await this.invoke('NotifyTyping', recipientId);
  }

  // ========== PRIVATE METHODS ==========
  private async invoke(methodName: string, ...args: any[]): Promise<any> {
    if (!this.connection) {
      throw new Error('Connection not initialized');
    }

    if (this.connection.state !== signalR.HubConnectionState.Connected) {
      // Queue the message if we're not connected
      this.messageQueue.push({ method: methodName, args });
      console.log(`Queued ${methodName} (${this.messageQueue.length} in queue)`);
      throw new Error('Connection not established. Message queued.');
    }

    try {
      return await this.connection.invoke(methodName, ...args);
    } catch (error) {
      console.error(`Error invoking ${methodName}:`, error);

      if (error instanceof Error && (
        error.message.includes('connection') ||
        error.message.includes('disconnected')
      )) {
        this.messageQueue.push({ method: methodName, args });
        console.log(`Queued ${methodName} due to error (${this.messageQueue.length} in queue)`);
      }

      throw error;
    }
  }

  private async flushMessageQueue(): Promise<void> {
    if (!this.connection || this.connection.state !== signalR.HubConnectionState.Connected) {
      return;
    }

    const queueCopy = [...this.messageQueue];
    this.messageQueue = [];

    for (const item of queueCopy) {
      try {
        await this.connection.invoke(item.method, ...item.args);
        console.log(`Successfully sent queued ${item.method}`);
      } catch (error) {
        console.error(`Failed to send queued ${item.method}:`, error);
        this.messageQueue.push(item);
      }
    }
  }

  // ========== PUBLIC GETTERS ==========
  public getConnectionId(): string | null {
    return this.connection?.connectionId || null;
  }

  public getConnectionState(): signalR.HubConnectionState {
    return this.connection?.state || signalR.HubConnectionState.Disconnected;
  }

  public isConnected(): boolean {
    return this.getConnectionState() === signalR.HubConnectionState.Connected;
  }

  public getQueueSize(): number {
    return this.messageQueue.length;
  }

  // ========== REMOVE LISTENERS ==========
  public offNotify(): void {
    if (this.connection) {
      this.connection.off('Notify');
    }
  }

  public offOnlineUsers(): void {
    if (this.connection) {
      this.connection.off('OnlineUsers');
    }
  }

  public offReceiveMessageList(): void {
    if (this.connection) {
      this.connection.off('ReceiveMessageList');
    }
  }

  public offReceiveNewMessage(): void {
    if (this.connection) {
      this.connection.off('ReceiveNewMessage');
    }
  }

  public offNotifyTypingToUser(): void {
    if (this.connection) {
      this.connection.off('NotifyTypingToUser');
    }
  }
}
