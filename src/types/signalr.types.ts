export interface User {
    id: string;
    name: string;
    connectionId?: string;
}

export interface Message {
    id?: string;
    user: string;
    text: string;
    timestamp: Date;
    connectionId?: string;
}

export interface SignalRConfig {
    hubUrl: string;
    withCredentials?: boolean;
    accessTokenFactory?: () => string | Promise<string>;
    automaticReconnect?: boolean | number[];
}

export interface SignalRConnection {
    connectionId: string;
    isConnected: boolean;
}

export interface HubMethods {
    sendMessage: (user: string, message: string) => Promise<void>;
    joinGroup: (groupName: string) => Promise<void>;
    leaveGroup: (groupName: string) => Promise<void>;
}