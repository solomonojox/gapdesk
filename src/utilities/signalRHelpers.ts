import { HubConnectionState } from '@microsoft/signalr';
import { Message, User } from '../types/signalr.types';

/**
 * Helper function to format messages
 */
export const formatMessage = (message: Message): string => {
  const time = new Date(message.timestamp).toLocaleTimeString();
  return `[${time}] ${message.user}: ${message.text}`;
};

/**
 * Helper to check if connection is in a valid state
 */
export const isValidConnectionState = (state: HubConnectionState): boolean => {
  return state === HubConnectionState.Connected || 
         state === HubConnectionState.Connecting || 
         state === HubConnectionState.Reconnecting;
};

/**
 * Helper to generate a reconnection delay with exponential backoff
 */
export const getReconnectionDelay = (attempt: number): number => {
  const baseDelay = 1000; // 1 second
  const maxDelay = 30000; // 30 seconds
  const delay = Math.min(baseDelay * Math.pow(2, attempt), maxDelay);
  
  // Add some randomness to prevent thundering herd
  const jitter = Math.random() * 1000;
  return delay + jitter;
};

/**
 * Helper to debounce SignalR invocations
 */
export const createDebouncedInvoke = <T>(
  invoke: (methodName: string, ...args: any[]) => Promise<T>,
  delay: number = 300
) => {
  let timeoutId: NodeJS.Timeout | null = null;
  
  return (methodName: string, ...args: any[]): Promise<T> => {
    return new Promise((resolve, reject) => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
      
      timeoutId = setTimeout(async () => {
        try {
          const result = await invoke(methodName, ...args);
          resolve(result);
        } catch (error) {
          reject(error);
        }
      }, delay);
    });
  };
};

/**
 * Helper to create connection status message
 */
export const getConnectionStatusMessage = (state: HubConnectionState): string => {
  switch (state) {
    case HubConnectionState.Connected:
      return 'Connected';
    case HubConnectionState.Connecting:
      return 'Connecting...';
    case HubConnectionState.Reconnecting:
      return 'Reconnecting...';
    case HubConnectionState.Disconnected:
      return 'Disconnected';
    case HubConnectionState.Disconnecting:
      return 'Disconnecting...';
    default:
      return 'Unknown';
  }
};

/**
 * Helper to get connection status color (for UI)
 */
export const getConnectionStatusColor = (state: HubConnectionState): string => {
  switch (state) {
    case HubConnectionState.Connected:
      return '#28a745'; // Green
    case HubConnectionState.Connecting:
    case HubConnectionState.Reconnecting:
      return '#ffc107'; // Yellow
    case HubConnectionState.Disconnected:
    case HubConnectionState.Disconnecting:
      return '#dc3545'; // Red
    default:
      return '#6c757d'; // Gray
  }
};

/**
 * Helper to validate SignalR configuration
 */
export const validateSignalRConfig = (config: {
  hubUrl: string;
  withCredentials?: boolean;
}): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (!config.hubUrl) {
    errors.push('hubUrl is required');
  } else if (!config.hubUrl.startsWith('http://') && !config.hubUrl.startsWith('https://') && !config.hubUrl.startsWith('ws://') && !config.hubUrl.startsWith('wss://')) {
    errors.push('hubUrl must start with http://, https://, ws://, or wss://');
  }
  
  if (config.withCredentials === undefined) {
    errors.push('withCredentials is required');
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Helper to create connection retry strategy
 */
export const createRetryStrategy = (
  maxRetries: number = 5,
  onRetry?: (attempt: number, delay: number) => void
) => {
  return async <T>(
    operation: () => Promise<T>,
    shouldRetry: (error: any) => boolean = () => true
  ): Promise<T> => {
    let lastError: any;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await operation();
      } catch (error) {
        lastError = error;
        
        if (attempt < maxRetries && shouldRetry(error)) {
          const delay = getReconnectionDelay(attempt);
          onRetry?.(attempt, delay);
          
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
        
        break;
      }
    }
    
    throw lastError;
  };
};

/**
 * Helper to parse SignalR error messages
 */
export const parseSignalRError = (error: any): string => {
  if (error instanceof Error) {
    return error.message;
  }
  
  if (typeof error === 'string') {
    return error;
  }
  
  if (error && typeof error === 'object') {
    // Try to extract error message from common patterns
    if (error.message) return error.message;
    if (error.error) return error.error;
    if (error.statusText) return error.statusText;
  }
  
  return 'Unknown SignalR error';
};

/**
 * Helper to manage user presence
 */
export class PresenceManager {
  private users: Map<string, User> = new Map();
  
  addUser(user: User): void {
    this.users.set(user.id, user);
  }
  
  removeUser(userId: string): void {
    this.users.delete(userId);
  }
  
  getUser(userId: string): User | undefined {
    return this.users.get(userId);
  }
  
  getAllUsers(): User[] {
    return Array.from(this.users.values());
  }
  
  getUserCount(): number {
    return this.users.size;
  }
  
  clear(): void {
    this.users.clear();
  }
  
  updateUserConnection(userId: string, connectionId: string): void {
    const user = this.users.get(userId);
    if (user) {
      user.connectionId = connectionId;
    }
  }
}

/**
 * Helper to create message batches for efficient sending
 */
export const createMessageBatcher = <T>(batchSize: number = 10, timeoutMs: number = 1000) => {
  let batch: T[] = [];
  let timeoutId: NodeJS.Timeout | null = null;
  let resolveCallback: ((batches: T[][]) => void) | null = null;
  
  const processBatch = (): T[][] => {
    const batches: T[][] = [];
    
    for (let i = 0; i < batch.length; i += batchSize) {
      batches.push(batch.slice(i, i + batchSize));
    }
    
    batch = [];
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    
    return batches;
  };
  
  return {
    add: (item: T): Promise<T[][]> => {
      return new Promise((resolve) => {
        batch.push(item);
        
        if (resolveCallback) {
          clearTimeout(timeoutId!);
        }
        
        resolveCallback = resolve;
        
        timeoutId = setTimeout(() => {
          if (resolveCallback) {
            const batches = processBatch();
            resolveCallback(batches);
            resolveCallback = null;
          }
        }, timeoutMs);
        
        // Process immediately if batch is full
        if (batch.length >= batchSize) {
          const batches = processBatch();
          resolveCallback?.(batches);
          resolveCallback = null;
        }
      });
    },
    
    flush: (): T[][] => {
      return processBatch();
    },
    
    getBatchSize: (): number => {
      return batch.length;
    }
  };
};

/**
 * Helper to create a connection health checker
 */
export const createConnectionHealthChecker = (
  checkInterval: number = 30000, // 30 seconds
  onUnhealthy?: () => void
) => {
  let lastPingTime: number = Date.now();
  let checkIntervalId: NodeJS.Timeout | null = null;
  
  const updateLastPing = (): void => {
    lastPingTime = Date.now();
  };
  
  const startChecking = (): void => {
    if (checkIntervalId) return;
    
    checkIntervalId = setInterval(() => {
      const timeSinceLastPing = Date.now() - lastPingTime;
      
      if (timeSinceLastPing > checkInterval * 2) {
        // Connection might be unhealthy
        onUnhealthy?.();
      }
    }, checkInterval);
  };
  
  const stopChecking = (): void => {
    if (checkIntervalId) {
      clearInterval(checkIntervalId);
      checkIntervalId = null;
    }
  };
  
  return {
    updateLastPing,
    startChecking,
    stopChecking,
    getLastPingTime: (): number => lastPingTime
  };
};

/**
 * Helper to serialize/deserialize SignalR messages
 */
export const messageSerializer = {
  serialize: (message: Message): string => {
    return JSON.stringify({
      ...message,
      timestamp: message.timestamp.toISOString()
    });
  },
  
  deserialize: (data: string): Message => {
    const parsed = JSON.parse(data);
    return {
      ...parsed,
      timestamp: new Date(parsed.timestamp)
    };
  }
};

/**
 * Helper to create a typed event emitter pattern for SignalR events
 */
export const createTypedEventEmitter = <T extends Record<string, any>>() => {
  const listeners: Map<keyof T, Set<(data: any) => void>> = new Map();
  
  return {
    on: <K extends keyof T>(event: K, callback: (data: T[K]) => void) => {
      if (!listeners.has(event)) {
        listeners.set(event, new Set());
      }
      listeners.get(event)!.add(callback);
      
      // Return unsubscribe function
      return () => {
        listeners.get(event)?.delete(callback);
      };
    },
    
    off: <K extends keyof T>(event: K, callback: (data: T[K]) => void) => {
      listeners.get(event)?.delete(callback);
    },
    
    emit: <K extends keyof T>(event: K, data: T[K]) => {
      listeners.get(event)?.forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error(`Error in event listener for ${String(event)}:`, error);
        }
      });
    },
    
    removeAllListeners: (event?: keyof T) => {
      if (event) {
        listeners.delete(event);
      } else {
        listeners.clear();
      }
    }
  };
};

// Example usage type for the typed event emitter
export type ChatEvents = {
  messageReceived: Message;
  userJoined: User;
  userLeft: string;
  connectionStatusChanged: HubConnectionState;
};