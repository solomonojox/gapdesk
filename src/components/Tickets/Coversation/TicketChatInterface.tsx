import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Send,
  Paperclip,
  Phone,
  MessageSquare,
  Clock,
  FileText,
  Loader2,
  Wifi,
  WifiOff,
  Users
} from 'lucide-react';
import { WhatsApp } from '@mui/icons-material';
import { useSignalR } from '../../../context/SignalRProvider';
import { SendMessagePayload, ChatMessage, User } from '../../../types/signalr.types';
import { ApiUrl } from '../../../config/apiUrl';

interface TicketChatInterfaceProps {
  ticketId: string;
  currentUser: User;
  recipientId: string;
  recipientName: string;
}

const TicketChatInterface: React.FC<TicketChatInterfaceProps> = ({
  ticketId,
  currentUser,
  recipientId,
  recipientName
}) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const lastTypingRef = useRef<number>(0);
  const [hasMoreMessages, setHasMoreMessages] = useState(true);

  const signalRConfig = {
    // baseUrl: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
    baseUrl: ApiUrl,
    domainName: window.location.hostname,
    withCredentials: true,
    automaticReconnect: true,
    accessToken: localStorage.getItem("gapdesk_token") || '',
  };

  const chatSignalR = useSignalR();
  const {
    messages,
    currentUsers,
    onlineUsers,
    typingUserId,
    connectionState,
    isConnected,
    isReady,
    startConnection,
    stopConnection,
    loadMessages,
    sendMessage: sendSignalRMessage,
    notifyTyping,
    error,
    getQueueSize,
  } = chatSignalR;

  useEffect(() => {
    if (isReady && !isConnected && !connectionState.isConnecting) {
      console.log('🔌 TicketChatInterface: Starting SignalR connection...');
      startConnection();
      setTimeout(loadInitialMessages,3000);
    }
  }, [isReady]);

  // Load initial messages when connected
  useEffect(() => {
    if (isConnected && recipientId && currentPage === 1) {
      loadInitialMessages();
    }
  }, [isConnected, recipientId, currentPage]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const loadInitialMessages = async () => {
    try {
      await loadMessages(recipientId, 1);
    } catch (err) {
      console.error('Failed to load messages:', err);
    }
  };

  const handleMessageInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setMessage(value);

    // Handle typing indicator
    if (value.trim() && !isTyping) {
      setIsTyping(true);
      handleTypingNotification();
    }

    // Clear typing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    // Set timeout to clear typing indicator
    typingTimeoutRef.current = setTimeout(() => {
      if (isTyping) {
        setIsTyping(false);
      }
    }, 1000);
  };

  const handleTypingNotification = useCallback(() => {
    const now = Date.now();
    // Throttle typing notifications (max once per second)
    if (now - lastTypingRef.current > 1000) {
      lastTypingRef.current = now;
      notifyTyping(recipientId);
    }
  }, [notifyTyping, recipientId]);

  const sendMessage = async () => {
    if (!message.trim() || !isConnected) return;

    const payload: SendMessagePayload = {
      receiverId: recipientId,
      content: message,
      isRead: false,
      ticketId: parseInt(ticketId),
    };

    try {
      await sendSignalRMessage(payload);
      setMessage('');

      // Clear typing indicator
      setIsTyping(false);

      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    } catch (err) {
      console.error('Failed to send message:', err);
      alert('Failed to send message. Please try again.');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleLoadMore = async () => {
    if (!hasMoreMessages) return;

    try {
      await loadMessages(recipientId, currentPage + 1);
      setCurrentPage(prev => prev + 1);
    } catch (err) {
      console.error('Failed to load more messages:', err);
    }
  };

  const formatTime = (timestamp: string | Date) => {
    const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const formatDate = (timestamp: string | Date) => {
    const date = typeof timestamp === 'string' ? new Date(timestamp) : timestamp;
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Check if recipient is typing
  const isRecipientTyping = typingUserId === recipientId;

  // Find recipient user info
  const recipientUser = [...currentUsers, ...onlineUsers].find(user => user.id === recipientId);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header with Connection Status */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg bg-blue-50">
              <MessageSquare className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-lg font-medium text-gray-900">Conversation</h1>
              <p className="text-xs text-gray-500">Ticket #{ticketId}</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* User Stats */}
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <Users className="h-4 w-4" />
              <span>{currentUsers.length} users</span>
              <span className="text-green-600">{onlineUsers.length} online</span>
            </div>

            {/* Connection Status */}
            <div className="flex items-center space-x-2">
              {connectionState.isConnecting ? (
                <div className="flex items-center space-x-2 text-yellow-600">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-xs">Connecting...</span>
                </div>
              ) : isConnected ? (
                <div className="flex items-center space-x-2 text-green-600">
                  <Wifi className="h-4 w-4" />
                  <span className="text-xs">Connected</span>
                  {getQueueSize() > 0 && (
                    <span className="text-xs bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded">
                      {getQueueSize()} queued
                    </span>
                  )}
                </div>
              ) : (
                <div className="flex items-center space-x-2 text-red-600">
                  <WifiOff className="h-4 w-4" />
                  <span className="text-xs">Disconnected</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Recipient Info & Typing Indicator */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="flex items-center">
              <div className={`w-3 h-3 rounded-full ${recipientUser?.isOnline ? 'bg-green-500' : 'bg-gray-400'} mr-2`} />
              <span className="font-medium text-gray-900">{recipientName}</span>
              {recipientUser?.role && (
                <span className={`ml-2 text-xs px-2 py-0.5 rounded ${recipientUser.role === 'staff' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}`}>
                  {recipientUser.role}
                </span>
              )}
            </div>
          </div>

          {isRecipientTyping && (
            <div className="flex items-center space-x-2 text-sm text-gray-600">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
              <span>Typing...</span>
            </div>
          )}
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Load More Button */}
        {hasMoreMessages && messages.length > 0 && (
          <div className="flex justify-center">
            <button
              onClick={handleLoadMore}
              className="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-700"
              disabled={connectionState.isConnecting}
            >
              Load older messages
            </button>
          </div>
        )}

        {/* Messages */}
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center text-gray-500">
              <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-300" />
              <p>No messages yet. Start the conversation!</p>
              {!isConnected && (
                <button
                  onClick={startConnection}
                  className="mt-4 px-4 py-2 text-sm bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                  Connect to load messages
                </button>
              )}
            </div>
          </div>
        ) : (
          [...messages]
            .sort((a, b) => {
              // const dateA = new Date(a.createdAt);
              // const dateB = new Date(b.createdAt);

              const dateA = new Date();
              const dateB = new Date();
              return dateA.getTime() - dateB.getTime();
            })
            .map((msg, index, array) => {
              // Group messages by date
              // const currentDate = formatDate(msg.createdAt);
              const currentDate = formatDate(new Date());
              const prevDate = index > 0 ? formatDate(new Date()) : null;
              const showDate = currentDate !== prevDate;

              return (
                <React.Fragment key={msg.id+"-"+index}>
                  {/* Date Separator */}
                  {showDate && (
                    <div className="flex justify-center my-4">
                      <span className="px-3 py-1 text-xs bg-gray-200 text-gray-700 rounded-full">
                        {currentDate}
                      </span>
                    </div>
                  )}

                  {/* Message */}
                  <div className={`flex ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${msg.senderId === currentUser.id ? 'order-2' : 'order-1'}`}>
                      {/* Message Header */}
                      <div className={`flex items-center space-x-2 mb-1 ${msg.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}>
                        <div className={`flex items-center space-x-2 ${msg.senderId === currentUser.id ? 'flex-row-reverse space-x-reverse' : ''}`}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium ${msg.senderId === currentUser.id ? 'bg-blue-500' : 'bg-gray-500'}`}>
                            {currentUser.email?.toLocaleUpperCase()[0]??"N/A"}
                          </div>
                          <div className={`text-sm ${msg.senderId === currentUser.id ? 'text-right' : 'text-left'}`}>
                            <p className="font-medium text-gray-900">
                              {msg.senderId === currentUser.id ? 'You' :  'Unknown'}
                            </p>
                            <p className="text-gray-500 flex items-center space-x-1 text-xs">
                              <Clock className="h-3 w-3" />
                              <span>{formatTime(new Date())}</span>
                              {msg.isRead && <span className="text-blue-500">✓✓</span>}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Message Bubble */}
                      <div className={`rounded-2xl px-4 py-3 shadow-sm ${msg.senderId === currentUser.id
                          ? 'bg-blue-500 text-white rounded-br-sm'
                          : 'bg-white text-gray-900 border border-gray-200 rounded-bl-sm'
                        }`}>
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      </div>
                    </div>
                  </div>
                </React.Fragment>
              );
            })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-end space-x-3">
          <div className="flex-1">
            <div className="relative">
              <textarea
                value={message}
                onChange={handleMessageInputChange}
                onKeyPress={handleKeyPress}
                placeholder={isConnected ? "Type your response..." : "Connecting to server..."}
                disabled={!isConnected}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm disabled:bg-gray-100 disabled:cursor-not-allowed"
                rows={2}
              />
              {!isConnected && (
                <div className="absolute inset-0 bg-gray-100 bg-opacity-75 flex items-center justify-center rounded-lg">
                  <span className="text-sm text-gray-500">Reconnecting...</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-1">
            <button
              className="flex items-center space-x-1 px-2 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200 border disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!isConnected}
            >
              <Paperclip className="h-4 w-4" />
              <span className="text-xs">Attach File</span>
            </button>
            <button
              className="flex items-center space-x-1 px-2 py-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200 border disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!isConnected}
            >
              <Phone className="h-4 w-4" />
              <span className="text-xs">Call Customer</span>
            </button>
            <button
              className="flex items-center space-x-0 px-2 py-1 bg-green-700 text-white hover:bg-green-500 rounded-lg transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!isConnected}
            >
              <div className="w-6">
                <WhatsApp fontSize="inherit" className="w-full h-full" />
              </div>
              <span className="text-xs">WhatsApp</span>
            </button>
          </div>
          <div className="flex items-center space-x-1">
            <button
              className="px-4 py-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200 border disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={!isConnected}
            >
              <span className="text-xs">Save Draft</span>
            </button>
            <button
              onClick={sendMessage}
              disabled={!message.trim() || !isConnected}
              className="flex items-center gap-2 px-4 py-2 text-white hover:bg-blue-600 rounded-lg transition-colors duration-200 bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className='w-4 h-4'/>
              <span className="text-xs">Send</span>
            </button>
          </div>
        </div>
      </div>

      {/* Error Display */}
      {error && (
        <div className="fixed bottom-4 right-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg shadow-lg max-w-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <WifiOff className="h-5 w-5 mr-2" />
              <span className="text-sm">{error}</span>
            </div>
            <button
              onClick={startConnection}
              className="ml-4 text-sm text-red-600 hover:text-red-800 underline"
            >
              Retry
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketChatInterface;
