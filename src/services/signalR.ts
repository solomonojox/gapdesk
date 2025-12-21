import * as signalR from '@microsoft/signalr';
import { SignalRConfig, HubMethods } from '../types/signalr.types';

export class SignalRService {
    private connection: signalR.HubConnection | null = null;
    private hubUrl: string;
    private isConnecting: boolean = false;
    private reconnectAttempts: number = 0;
    private maxReconnectAttempts: number = 5;

    constructor(config: SignalRConfig) {
        this.hubUrl = config.hubUrl;
        this.initializeConnection(config);
    }

    private initializeConnection(config: SignalRConfig): void {
        this.connection = new signalR.HubConnectionBuilder()
            .withUrl(config.hubUrl, {
                withCredentials: config.withCredentials || false,
                accessTokenFactory: config.accessTokenFactory,
            })
            .withAutomaticReconnect(config.automaticReconnect || [0, 2000, 10000, 30000])
            .configureLogging(signalR.LogLevel.Information)
            .build();
    }

    public async startConnection(): Promise<void> {
        if (!this.connection) {
            throw new Error('Connection not initialized');
        }

        if (this.isConnecting) {
            return;
        }

        this.isConnecting = true;

        try {
            await this.connection.start();
            console.log('SignalR Connected:', this.connection.connectionId);
            this.reconnectAttempts = 0;
        } catch (err) {
            console.error('SignalR Connection Error:', err);

            // Implement exponential backoff for reconnection
            if (this.reconnectAttempts < this.maxReconnectAttempts) {
                this.reconnectAttempts++;
                const delay = Math.min(1000 * Math.pow(2, this.reconnectAttempts), 30000);

                setTimeout(() => {
                    this.startConnection();
                }, delay);
            }
        } finally {
            this.isConnecting = false;
        }
    }

    public async stopConnection(): Promise<void> {
        if (this.connection) {
            await this.connection.stop();
            console.log('SignalR Disconnected');
        }
    }

    public on<T>(methodName: string, callback: (data: T) => void): void {
        if (this.connection) {
            this.connection.on(methodName, callback);
        }
    }

    public off(methodName: string): void {
        if (this.connection) {
            this.connection.off(methodName);
        }
    }

    public async invoke<T>(methodName: string, ...args: any[]): Promise<T> {
        if (!this.connection) {
            throw new Error('Connection not initialized');
        }

        if (this.connection.state !== signalR.HubConnectionState.Connected) {
            throw new Error('Connection not established');
        }

        return await this.connection.invoke<T>(methodName, ...args);
    }

    public getConnectionId(): string | null {
        return this.connection?.connectionId || null;
    }

    public getConnectionState(): signalR.HubConnectionState {
        return this.connection?.state || signalR.HubConnectionState.Disconnected;
    }

    public isConnected(): boolean {
        return this.getConnectionState() === signalR.HubConnectionState.Connected;
    }

    // Event handler methods
    public onReconnecting(callback: (error?: Error) => void): void {
        if (this.connection) {
            this.connection.onreconnecting(callback);
        }
    }

    public onReconnected(callback: (connectionId?: string) => void): void {
        if (this.connection) {
            this.connection.onreconnected(callback);
        }
    }

    public onClose(callback: (error?: Error) => void): void {
        if (this.connection) {
            this.connection.onclose(callback);
        }
    }
}