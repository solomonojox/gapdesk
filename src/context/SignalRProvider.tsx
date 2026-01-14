import React, { createContext, useContext, useEffect, useRef, useState, ReactNode } from 'react';
import { TicketSignalRService } from '../services/signalR';
import { SignalRConfig, ConnectionState, ChatMessage, User, SendMessagePayload } from '../types/signalr.types';

interface SignalRContextType {
  connectionState: ConnectionState;
  messages: ChatMessage[];
  currentUsers: User[];
  onlineUsers: User[];
  typingUserId?: string;
  error?: string;
  isReady: boolean;
  startConnection: () => Promise<void>;
  stopConnection: () => Promise<void>;
  loadMessages: (recipientId: string, page?: number) => Promise<void>;
  sendMessage: (payload: SendMessagePayload) => Promise<void>;
  notifyTyping: (recipientId: string) => Promise<void>;
  isConnected: boolean;
  getConnectionId: () => string | null;
  getQueueSize: () => number;
}

const SignalRContext = createContext<SignalRContextType | null>(null);

interface SignalRProviderProps {
  children: ReactNode;
  config: SignalRConfig;
  autoConnect?: boolean;
}

export const SignalRProvider: React.FC<SignalRProviderProps> = ({
  children,
  config,
  autoConnect = false
}) => {
  const signalRServiceRef = useRef<TicketSignalRService | null>(null);
  const lastTypingTimeRef = useRef<number>(0);
  const isInitializedRef = useRef(false);

  const [isReady, setIsReady] = useState(false);
  const [connectionState, setConnectionState] = useState<ConnectionState>({
    isConnected: false,
    isConnecting: false,
  });

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentUsers, setCurrentUsers] = useState<User[]>([]);
  const [onlineUsers, setOnlineUsers] = useState<User[]>([]);
  const [typingUserId, setTypingUserId] = useState<string | undefined>();
  const [error, setError] = useState<string | undefined>();

  useEffect(() => {
    if (isInitializedRef.current || !config.baseUrl) return;
    isInitializedRef.current = true;
    try {
      const service = new TicketSignalRService(config);
      signalRServiceRef.current = service;
      service.onNotify((users: User[]) => {
        setCurrentUsers(users);
      });

      service.onOnlineUsers((users: User[]) => {
        setOnlineUsers(users);
      });

      service.onReceiveMessageList((newMessages: ChatMessage[]) => {
        console.log('ReceiveMessageList:', newMessages);
        setMessages(prev => {
          const existingIds = new Set(prev.map(m => m.id));
          const uniqueNewMessages = newMessages.filter(m => !existingIds.has(m.id));
          return [...prev, ...uniqueNewMessages];
        });
      });

      service.onReceiveNewMessage((message: ChatMessage) => {
        console.log('ReceiveNewMessage:', message);
        setMessages(prev => {
          const exists = prev.some(m => m.id === message.id);
          if (exists) return prev;
          return [message, ...prev];
        });
      });

      service.onNotifyTypingToUser((senderUserId: string) => {
        console.log('NotifyTypingToUser - Sender:', senderUserId);
        setTypingUserId(senderUserId);
        setTimeout(() => setTypingUserId(undefined), 3000);
      });

      // Mark as ready
      setIsReady(true);
      console.log('SignalR Service Ready');

      // Auto-connect if enabled
      if (autoConnect) {
        console.log('Auto-connecting SignalR...');
        startConnection();
      }
    } catch (err) {
      console.error('Failed to initialize SignalR:', err);
      setError(`Initialization failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
      setIsReady(false);
    }

    return () => {
      if (signalRServiceRef.current) {
        signalRServiceRef.current.stopConnection();
        signalRServiceRef.current.offNotify();
        signalRServiceRef.current.offOnlineUsers();
        signalRServiceRef.current.offReceiveMessageList();
        signalRServiceRef.current.offReceiveNewMessage();
        signalRServiceRef.current.offNotifyTypingToUser();
      }
    };
  }, []); // Empty deps - run ONCE

  const startConnection = async () => {
    if (!isReady) {
      await new Promise(resolve => setTimeout(resolve, 100));
      if (!signalRServiceRef.current) {
        return;
      }
    }
    const service = signalRServiceRef.current;
    if (!service) {
      return;
    }
    setConnectionState(prev => ({ ...prev, isConnecting: true, error: undefined }));
    setError(undefined);

    try {
      await service.startConnection();
      const connectionId = service.getConnectionId() || undefined;

      setConnectionState({
        isConnected: true,
        isConnecting: false,
        connectionId,
      });

      console.log('Connected to SignalR - Connection ID:', connectionId);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      console.error('Connection failed:', errorMessage);
      setConnectionState(prev => ({
        ...prev,
        isConnecting: false,
        error: errorMessage,
      }));
      setError(`Connection failed: ${errorMessage}`);
    }
  };

  const stopConnection = async () => {
    const service = signalRServiceRef.current;
    if (!service) return;

    await service.stopConnection();

    setConnectionState({
      isConnected: false,
      isConnecting: false,
    });

    setMessages([]);
    setCurrentUsers([]);
    setOnlineUsers([]);
    setTypingUserId(undefined);
    setError(undefined);
  };

  const loadMessages = async (recipientId: string, page: number = 1) => {
    const service = signalRServiceRef.current;
    if (!service || !service.isConnected()) {
      throw new Error('Not connected to server');
    }
    console.log("LOADING MESSAGES FROM THE SERVER");
    return await service.loadMessages(recipientId, page);
  };

  const sendMessage = async (payload: SendMessagePayload) => {
    const service = signalRServiceRef.current;
    if (!service || !service.isConnected()) {
      throw new Error('Not connected to server');
    }
    return await service.sendMessage(payload);
  };

  const notifyTyping = async (recipientId: string) => {
    const service = signalRServiceRef.current;
    if (!service || !service.isConnected()) {
      return;
    }

    const now = Date.now();
    if (now - lastTypingTimeRef.current > 1000) {
      lastTypingTimeRef.current = now;
      await service.notifyTyping(recipientId);
    }
  };

  const value: SignalRContextType = {
    connectionState,
    messages,
    currentUsers,
    onlineUsers,
    typingUserId,
    error,
    isReady,
    startConnection,
    stopConnection,
    loadMessages,
    sendMessage,
    notifyTyping,
    isConnected: connectionState.isConnected,
    getConnectionId: () => signalRServiceRef.current?.getConnectionId() || null,
    getQueueSize: () => signalRServiceRef.current?.getQueueSize() || 0,
  };

  return (
    <SignalRContext.Provider value={value}>
      {children}
    </SignalRContext.Provider>
  );
};

export const useSignalR = (): SignalRContextType => {
  const context = useContext(SignalRContext);
  if (!context) {
    throw new Error('useSignalR must be used within a SignalRProvider');
  }
  return context;
};
