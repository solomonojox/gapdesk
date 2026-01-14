export interface User {
  id: string;
  name: string;
  email?: string;
  avatar?: string;
  isOnline?: boolean;
  role?: string;
  lastSeen?: Date;
}

export interface ChatMessage {
  id: string;
  messageId: string;
  senderId: string;
  receiverId: string;
  content: string;
  isRead: boolean;
  ticketId: string | null;
  createdAt: Date;
  updatedAt?: Date;
  sender?: User;
  receiver?: User;
}

// Matching backend SendMessage payload structure
export interface SendMessagePayload {
  receiverId: string | null;
  content: string;
  isRead: boolean;
  ticketId: number;
}

export interface SignalRConfig {
  baseUrl: string;
  domainName: string;
  withCredentials?: boolean;
  automaticReconnect?: boolean | number[];
  accessToken?: string;
}

export interface ConnectionState {
  isConnected: boolean;
  isConnecting: boolean;
  connectionId?: string;
  error?: string;
}

// Response types matching backend
export interface NotifyResponse {
  currentUsers: User[];
}

export interface OnlineUsersResponse {
  onlineUsers: User[];
}

export interface MessageListResponse {
  messages: ChatMessage[];
}

export interface NewMessageResponse {
  message: ChatMessage;
}

export interface TypingNotificationResponse {
  senderUserId: string;
}
