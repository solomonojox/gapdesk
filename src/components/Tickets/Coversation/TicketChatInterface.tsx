import React, { useState } from 'react';
import { Send, Paperclip, Phone, MessageSquare, User, Clock, FileText, PhoneCallIcon, SendIcon } from 'lucide-react';
import { WhatsApp } from '@mui/icons-material';

const TicketChatInterface = () => {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'Sarah Johnson',
      role: 'client',
      timestamp: '10:30:00 AM',
      content: "I'm having trouble logging into the mobile app. It keeps showing an error message saying 'Invalid credentials' even though I'm using the correct username and password.",
      attachment: 'screenshot-error.png'
    },
    {
      id: 2,
      sender: 'John Doe',
      role: 'staff',
      timestamp: '10:45:00 AM',
      content: "Hi Sarah, thank you for reaching out. I understand you're experiencing login issues with our mobile app. Let me help you resolve this. Can you please try the following steps:\n\n1. Clear the app cache\n2. Log out and log back in\n3. Update to the latest version if available\n\nPlease let me know if this resolves the issue."
    },
    {
      id: 3,
      sender: 'Sarah Johnson',
      role: 'client',
      timestamp: '11:15:00 AM',
      content: "I tried all the steps you mentioned, but I'm still getting the same error. The app is already updated to the latest version (v2.1.3)."
    },
    {
      id: 4,
      sender: 'John Doe',
      role: 'staff',
      timestamp: '11:30:00 AM',
      content: "Thank you for trying those steps. I'm escalating this to our technical team for further investigation. In the meantime, you can access your account through our web portal. I'll keep you updated on the progress."
    }
  ]);

  const sendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        sender: 'You',
        role: 'client',
        timestamp: new Date().toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        content: message
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 pb-4 flex items-center justify-between ">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg">
            <MessageSquare className="h-6 w-6 text-primary" />
          </div>
          <div>
            <h1 className="text-lg font-medium text-gray-900">Conversation</h1>
            <p className="text-xs text-gray-500">Ticket #12345</p>
          </div>
        </div>
        {/* <div className="flex items-center space-x-2">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            In Progress
          </span>
        </div> */}
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg) => (
          <div key={msg.id} className={`flex ${msg.role === 'staff' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md xl:max-w-lg ${msg.role === 'staff' ? 'order-2' : 'order-1'}`}>
              {/* Message Header */}
              <div className={`flex items-center space-x-2 mb-1 ${msg.role === 'staff' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex items-center space-x-2 ${msg.role === 'staff' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium ${msg.role === 'staff' ? 'bg-blue-500' : 'bg-gray-500'
                    }`}>
                    {msg.role === 'staff' ? 'JD' : 'SJ'}
                  </div>
                  <div className={`text-sm ${msg.role === 'staff' ? 'text-right' : 'text-left'}`}>
                    <p className="font-medium text-gray-900">{msg.sender}</p>
                    <p className="text-gray-500 flex items-center space-x-1 text-xs">
                      <Clock className="h-3 w-3" />
                      <span>{msg.timestamp}</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Message Bubble */}
              <div className={`rounded-2xl px-4 py-3 shadow-sm ${msg.role === 'staff'
                  ? 'bg-blue-500 text-white rounded-br-sm'
                  : 'bg-white text-gray-900 border border-gray-200 rounded-bl-sm'
                }`}>
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>

                {/* Attachment */}
                {msg.attachment && (
                  <div className={`mt-3 p-3 rounded-lg border ${msg.role === 'staff'
                      ? 'bg-blue-400 border-blue-300'
                      : 'bg-gray-50 border-gray-200'
                    }`}>
                    <div className="flex items-center space-x-2">
                      <FileText className={`h-4 w-4 ${msg.role === 'staff' ? 'text-blue-100' : 'text-gray-500'}`} />
                      <span className={`text-sm ${msg.role === 'staff' ? 'text-blue-100' : 'text-gray-700'}`}>
                        {msg.attachment}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Message Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-end space-x-3">
          <div className="flex-1">
            <div className="relative">
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your response..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none text-sm"
                rows={2}
              />
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-1">
            <button className="flex items-center space-x-1 px-2 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200 border">
              <Paperclip className="h-4 w-4" />
              <span className="text-xs">Attach File</span>
            </button>
            <button className="flex items-center space-x-1 px-2 py-2 text-green-600 bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-200 border">
              <PhoneCallIcon className="h-4 w-4" />
              <span className="text-xs">Call Customer</span>
            </button>
            <button className="flex items-center space-x-0 px-2 py-1 bg-green-700 text-white hover:bg-green-500 rounded-lg transition-colors duration-200">
              <div className="w-6">
                <WhatsApp fontSize="inherit" className="w-full h-full" />
              </div>
              <span className="text-xs">WhatsApp</span>
            </button>
          </div>
          <div className="flex items-center space-x-1">
            <button className="px-4 py-1 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200 border">
              <span className="text-xs">Save Draft</span>
            </button>
            <button className="flex items-center gap-2 px-4 py-2 text-white hover:bg-primaryHover rounded-lg transition-colors duration-200 bg-primary" onClick={sendMessage}>
              <Send className='w-4 h-4'/>
              <span className="text-xs">Send</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketChatInterface;