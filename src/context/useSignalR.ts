import { useEffect, useRef, useState, useCallback } from 'react';
import { SignalRService } from '../services/signalR';
import { SignalRConfig, SignalRConnection } from '../types/signalr.types';

export const useSignalR = (config: SignalRConfig) => {
    const signalRServiceRef = useRef<SignalRService | null>(null);
    const [connectionState, setConnectionState] = useState<SignalRConnection>({
        connectionId: '',
        isConnected: false,
    });
    const [error, setError] = useState<string | null>(null);

    const initialize = useCallback(() => {
        try {
            signalRServiceRef.current = new SignalRService(config);

            // Setup connection state listeners
            signalRServiceRef.current.onReconnecting(() => {
                console.log('SignalR reconnecting...');
                setConnectionState(prev => ({ ...prev, isConnected: false }));
            });

            signalRServiceRef.current.onReconnected((connectionId) => {
                console.log('SignalR reconnected:', connectionId);
                setConnectionState({
                    connectionId: connectionId || '',
                    isConnected: true,
                });
            });

            signalRServiceRef.current.onClose((err) => {
                console.log('SignalR connection closed:', err);
                setConnectionState({
                    connectionId: '',
                    isConnected: false,
                });
                if (err) {
                    setError(`Connection closed: ${err.message}`);
                }
            });

            return signalRServiceRef.current;
        } catch (err) {
            setError(`Failed to initialize SignalR: ${err instanceof Error ? err.message : 'Unknown error'}`);
            return null;
        }
    }, [config]);

    const startConnection = useCallback(async () => {
        if (!signalRServiceRef.current) {
            const service = initialize();
            if (!service) return;
        }

        try {
            await signalRServiceRef.current!.startConnection();
            const connectionId = signalRServiceRef.current!.getConnectionId();

            setConnectionState({
                connectionId: connectionId || '',
                isConnected: true,
            });
            setError(null);
        } catch (err) {
            setError(`Failed to start connection: ${err instanceof Error ? err.message : 'Unknown error'}`);
        }
    }, [initialize]);

    const stopConnection = useCallback(async () => {
        if (signalRServiceRef.current) {
            await signalRServiceRef.current.stopConnection();
            setConnectionState({
                connectionId: '',
                isConnected: false,
            });
        }
    }, []);

    const invoke = useCallback(async <T,>(methodName: string, ...args: any[]): Promise<T> => {
        if (!signalRServiceRef.current) {
            throw new Error('SignalR service not initialized');
        }
        return await signalRServiceRef.current.invoke<T>(methodName, ...args);
    }, []);

    const on = useCallback(<T,>(methodName: string, callback: (data: T) => void) => {
        if (signalRServiceRef.current) {
            signalRServiceRef.current.on<T>(methodName, callback);
        }
    }, []);

    const off = useCallback((methodName: string) => {
        if (signalRServiceRef.current) {
            signalRServiceRef.current.off(methodName);
        }
    }, []);

    useEffect(() => {
        // Auto-start connection if needed
        // startConnection();

        return () => {
            // Cleanup on unmount
            stopConnection();
        };
    }, [startConnection, stopConnection]);

    return {
        connectionState,
        error,
        startConnection,
        stopConnection,
        invoke,
        on,
        off,
        getConnectionId: () => signalRServiceRef.current?.getConnectionId() || null,
        isConnected: () => signalRServiceRef.current?.isConnected() || false,
    };
};