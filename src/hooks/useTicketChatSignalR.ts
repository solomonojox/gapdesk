import { useState, useEffect, useRef, useCallback } from 'react';
import { TicketSignalRService } from '../services/signalR';
import {
  SignalRConfig,
  ConnectionState,
  ChatMessage,
  User,
  SendMessagePayload
} from '../types/signalr.types';

interface UseTicketChatSignalRReturn {
  // State
  connectionState: ConnectionState;
  messages: ChatMessage[];
  currentUsers: User[]; // From "Notify" listener
  onlineUsers: User[]; // From "OnlineUsers" listener
  typingUserId?: string; // From "NotifyTypingToUser" listener (returns senderUserId)

  // Actions
  startConnection: () => Promise<void>;
  stopConnection: () => Promise<void>;
  loadMessages: (recipientId: string, page?: number) => Promise<void>;
  sendMessage: (payload: SendMessagePayload) => Promise<void>;
  notifyTyping: (recipientId: string) => Promise<void>;

  // Getters
  isConnected: boolean;
  getConnectionId: () => string | null;
  getQueueSize: () => number;

  // Error
  error?: string;
}

export const useTicketChatSignalR = (config: SignalRConfig): UseTicketChatSignalRReturn => {
  const signalRServiceRef = useRef<TicketSignalRService | null>(null);
  const lastTypingTimeRef = useRef<number>(0);
  const [connectionState, setConnectionState] = useState<ConnectionState>({
    isConnected: false,
    isConnecting: false,
  });

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentUsers, setCurrentUsers] = useState<User[]>([]); // From Notify
  const [onlineUsers, setOnlineUsers] = useState<User[]>([]); // From OnlineUsers
  const [typingUserId, setTypingUserId] = useState<string | undefined>();
  const [error, setError] = useState<string | undefined>();

  const initializeService = useCallback(() => {
    try {
      const service = new TicketSignalRService(config);
      signalRServiceRef.current = service;
      return service;
    } catch (err) {
      setError(`Failed to initialize: ${err instanceof Error ? err.message : 'Unknown error'}`);
      return null;
    }
  }, [config]);

  const setupListeners = useCallback(() => {
    const service = signalRServiceRef.current;
    if (!service) return;

    // Listen for "Notify" - returns current users (as per backend spec)
    service.onNotify((users: User[]) => {
      console.log('Notify - Current users:', users);
      setCurrentUsers(users);
    });

    // Listen for "OnlineUsers" - returns online users
    service.onOnlineUsers((users: User[]) => {
      console.log('OnlineUsers:', users);
      setOnlineUsers(users);
    });

    // Listen for "ReceiveMessageList" - returns message list
    service.onReceiveMessageList((newMessages: ChatMessage[]) => {
      console.log('ReceiveMessageList:', newMessages);
      setMessages(prev => {
        // Filter out duplicates
        const existingIds = new Set(prev.map(m => m.id));
        const uniqueNewMessages = newMessages.filter(m => !existingIds.has(m.id));
        return [...prev, ...uniqueNewMessages];
      });
    });

    // Listen for "ReceiveNewMessage" - returns single message
    service.onReceiveNewMessage((message: ChatMessage) => {
      console.log('ReceiveNewMessage:', message);
      setMessages(prev => {
        // Check if message already exists
        const exists = prev.some(m => m.id === message.id);
        if (exists) return prev;
        return [message, ...prev];
      });
    });

    // Listen for "NotifyTypingToUser" - returns senderUserId (as per backend spec)
    service.onNotifyTypingToUser((senderUserId: string) => {
      console.log('NotifyTypingToUser - Sender:', senderUserId);
      setTypingUserId(senderUserId);

      // Auto-clear typing indicator after 3 seconds
      setTimeout(() => {
        setTypingUserId(undefined);
      }, 3000);
    });
  }, []);

  const cleanupListeners = useCallback(() => {
    const service = signalRServiceRef.current;
    if (!service) return;

    service.offNotify();
    service.offOnlineUsers();
    service.offReceiveMessageList();
    service.offReceiveNewMessage();
    service.offNotifyTypingToUser();
  }, []);

  const startConnection = useCallback(async () => {
    if (!signalRServiceRef.current) {
      initializeService();
    }

    setConnectionState(prev => ({ ...prev, isConnecting: true, error: undefined }));
    setError(undefined);

    try {
      await signalRServiceRef.current!.startConnection();
      const connectionId = signalRServiceRef.current!.getConnectionId() || undefined;

      setConnectionState({
        isConnected: true,
        isConnecting: false,
        connectionId,
      });

      // Setup listeners after successful connection
      setupListeners();
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setConnectionState(prev => ({
        ...prev,
        isConnecting: false,
        error: errorMessage,
      }));
      setError(`Connection failed: ${errorMessage}`);
    }
  }, [initializeService, setupListeners]);

  const stopConnection = useCallback(async () => {
    const service = signalRServiceRef.current;
    if (!service) return;

    await service.stopConnection();
    cleanupListeners();

    setConnectionState({
      isConnected: false,
      isConnecting: false,
    });

    // Clear states
    setMessages([]);
    setCurrentUsers([]);
    setOnlineUsers([]);
    setTypingUserId(undefined);
    setError(undefined);
  }, [cleanupListeners]);

  // Chat actions matching backend spec
  const loadMessages = useCallback(async (recipientId: string, page: number = 1) => {
    const service = signalRServiceRef.current;
    if (!service || !service.isConnected()) {
      throw new Error('Not connected to server');
    }

    return await service.loadMessages(recipientId, page);
  }, []);

  const sendMessage = useCallback(async (payload: SendMessagePayload) => {
    const service = signalRServiceRef.current;
    if (!service || !service.isConnected()) {
      throw new Error('Not connected to server');
    }

    return await service.sendMessage(payload);
  }, []);

  const notifyTyping = useCallback(async (recipientId: string) => {
    const service = signalRServiceRef.current;
    if (!service || !service.isConnected()) {
      return;
    }

    // Debounce typing notifications
    const now = Date.now();

    if (now - lastTypingTimeRef.current > 1000) {
      lastTypingTimeRef.current = now;
      await service.notifyTyping(recipientId);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;

    const initialize = async () => {
      const service = initializeService();
      if (!service || !isMounted) return;

      if (config.baseUrl) {
        try {
          await startConnection();
        } catch (error) {
          console.error('Failed to auto-start connection:', error);
        }
      }
    };

    initialize();

    return () => {
      isMounted = false;
      cleanupListeners();
      stopConnection();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Empty deps - run only once on mount

  return {
    // State
    connectionState,
    messages,
    currentUsers,
    onlineUsers,
    typingUserId,

    // Actions
    startConnection,
    stopConnection,
    loadMessages,
    sendMessage,
    notifyTyping,

    // Getters
    isConnected: connectionState.isConnected,
    getConnectionId: () => signalRServiceRef.current?.getConnectionId() || null,
    getQueueSize: () => signalRServiceRef.current?.getQueueSize() || 0,

    // Error
    error,
  };
};
