import React, { useState, useCallback, useEffect, useRef } from 'react';
import { useSignalR } from '../context/SignalRProvider';
import { SendMessagePayload, User, ChatMessage } from '../types/signalr.types';
import '../ChatComponent.css';

const ChatComponent: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [selectedRecipient, setSelectedRecipient] = useState<User | null>(null);
  const [messageInput, setMessageInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Use the shared SignalR context
  const chatSignalR = useSignalR();

  // Connect when service is ready
  useEffect(() => {
    if (chatSignalR.isReady && !chatSignalR.isConnected && !chatSignalR.connectionState.isConnecting) {
      console.log('🔌 ChatComponent: Starting SignalR connection...');
      chatSignalR.startConnection();
    }
  }, [chatSignalR.isReady]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [chatSignalR.messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Handle typing indicator
  const handleTyping = useCallback(() => {
    if (!selectedRecipient || !isTyping) return;

    chatSignalR.notifyTyping(selectedRecipient.id);
  }, [selectedRecipient, isTyping, chatSignalR]);

  // Handle message input change
  const handleMessageInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessageInput(e.target.value);

    if (!isTyping) {
      setIsTyping(true);
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  // Handle send message
  const handleSendMessage = async () => {
    if (!messageInput.trim() || !selectedRecipient || !currentUser) return;

    const payload: SendMessagePayload = {
      receiverId: selectedRecipient.id,
      content: messageInput,
      isRead: false,
      ticketId:0, // ENSURE TO UPDATE THIS TO BE DYNAMIC
    };

    try {
      await chatSignalR.sendMessage(payload);
      setMessageInput('');
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  // Handle user selection
  const handleSelectUser = (user: User) => {
    setSelectedRecipient(user);
    chatSignalR.loadMessages(user.id, 1);
  };

  // Load more messages
  const handleLoadMore = () => {
    if (!selectedRecipient) return;

    chatSignalR.loadMessages(selectedRecipient.id, 2);
  };

  // Format timestamp
  const formatTime = (date: Date) => {
    return new Date(date).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Check if user is typing
  const isUserTyping = selectedRecipient && chatSignalR.typingUserId === selectedRecipient.id;

  return (
    <div className="chat-container">
      {/* Connection Status */}
      <div className="connection-status">
        <div className={`status-indicator ${chatSignalR.isConnected ? 'connected' : 'disconnected'}`} />
        <span>
          {chatSignalR.isConnected
            ? `Connected (${chatSignalR.connectionState.connectionId?.slice(0, 8)}...)`
            : 'Disconnected'}
        </span>
        {chatSignalR.getQueueSize() > 0 && (
          <span className="queue-badge">
            {chatSignalR.getQueueSize()} queued
          </span>
        )}
      </div>

      {/* Main Chat Layout */}
      <div className="chat-layout">
        {/* User List Sidebar */}
        <div className="user-sidebar">
          <h3>Online Users ({chatSignalR.onlineUsers.length})</h3>
          <div className="user-list">
            {chatSignalR.onlineUsers.map((user: User,index : number) => (
              <div
                key={user.id+'-'+index}
                className={`user-item ${selectedRecipient?.id === user.id ? 'selected' : ''}`}
                onClick={() => handleSelectUser(user)}
              >
                <div className="user-avatar">
                  {user.name.charAt(0).toUpperCase()}
                </div>
                <div className="user-info">
                  <div className="user-name">{user.name}</div>
                  <div className="user-status">
                    <span className="status-dot online" />
                    Online
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="chat-area">
          {selectedRecipient ? (
            <>
              {/* Chat Header */}
              <div className="chat-header">
                <div className="recipient-info">
                  <div className="recipient-avatar">
                    {selectedRecipient.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="recipient-name">{selectedRecipient.name}</div>
                    <div className="recipient-status">
                      {isUserTyping ? (
                        <span className="typing-indicator">typing...</span>
                      ) : (
                        <span>Online</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Messages Container */}
              <div className="messages-container">
                {chatSignalR.messages.length > 0 && (
                  <button
                    className="load-more-btn"
                    onClick={handleLoadMore}
                  >
                    Load more messages
                  </button>
                )}

                {[...chatSignalR.messages]
                  .reverse()
                  .map((message) => (
                    <div
                      key={message.messageId}
                      className={`message ${message.senderId === currentUser?.id ? 'sent' : 'received'}`}
                    >
                      <div className="message-content">
                        <div className="message-text">{message.content}</div>
                        <div className="message-time">
                          {formatTime(message.createdAt)}
                          {message.isRead && <span className="read-indicator">✓✓</span>}
                        </div>
                      </div>
                    </div>
                  ))}
                <div ref={messagesEndRef} />
              </div>

              {/* Message Input */}
              <div className="message-input-container">
                <input
                  type="text"
                  value={messageInput}
                  onChange={handleMessageInputChange}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Type a message..."
                  className="message-input"
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!messageInput.trim()}
                  className="send-button"
                >
                  Send
                </button>
              </div>
            </>
          ) : (
            <div className="no-chat-selected">
              <div className="welcome-message">
                <h2>Welcome to Chat</h2>
                <p>Select a user from the sidebar to start chatting</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Error Display */}
      {chatSignalR.error && (
        <div className="error-message">
          Error: {chatSignalR.error}
        </div>
      )}
    </div>
  );
};

export default ChatComponent;
