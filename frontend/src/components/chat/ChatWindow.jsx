import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ModernInput from '../ui/ModernInput';
import ModernButton from '../ui/ModernButton';

const ChatWindow = ({ messages = [], onSendMessage, loading = false }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);
  // const [isTyping, setIsTyping] = useState(false); // Currently unused

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    onSendMessage(newMessage);
    setNewMessage('');
    // setIsTyping(false); // Currently unused
  };

  const handleTyping = (e) => {
    setNewMessage(e.target.value);
    // setIsTyping(e.target.value.length > 0); // Currently unused
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  const messageVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.3 }
    },
    exit: { 
      opacity: 0, 
      y: -20, 
      scale: 0.95,
      transition: { duration: 0.2 }
    }
  };

  return (
    <div 
      className="chat-window"
      style={{
        height: '600px',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--glass-bg)',
        backdropFilter: 'blur(20px)',
        border: '1px solid var(--glass-border)',
        borderRadius: 'var(--radius-xl)',
        overflow: 'hidden'
      }}
    >
      {/* Chat Header */}
      <div 
        className="chat-header"
        style={{
          padding: 'var(--spacing-lg)',
          borderBottom: '1px solid var(--glass-border)',
          background: 'rgba(255, 255, 255, 0.05)'
        }}
      >
        <div className="flex items-center gap-md">
          <div 
            className="chat-avatar"
            style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-white)',
              fontWeight: '600'
            }}
          >
            <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </div>
          <div>
            <h3 
              className="font-semibold"
              style={{ color: 'var(--text-white)' }}
            >
              RENTup Support
            </h3>
            <p 
              className="text-sm"
              style={{ color: 'var(--text-light)' }}
            >
              {loading ? 'Typing...' : 'Online'}
            </p>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div 
        className="messages-container"
        style={{
          flex: 1,
          overflowY: 'auto',
          padding: 'var(--spacing-lg)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--spacing-md)'
        }}
      >
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={message.id || index}
              variants={messageVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              className={`message ${message.sender === 'user' ? 'user-message' : 'bot-message'}`}
              style={{
                alignSelf: message.sender === 'user' ? 'flex-end' : 'flex-start',
                maxWidth: '70%'
              }}
            >
              <div
                className="message-bubble"
                style={{
                  background: message.sender === 'user' 
                    ? 'linear-gradient(135deg, var(--primary-color), var(--accent-color))'
                    : 'var(--glass-bg)',
                  border: '1px solid var(--glass-border)',
                  borderRadius: message.sender === 'user' 
                    ? 'var(--radius-lg) var(--radius-lg) var(--radius-sm) var(--radius-lg)'
                    : 'var(--radius-lg) var(--radius-lg) var(--radius-lg) var(--radius-sm)',
                  padding: 'var(--spacing-md) var(--spacing-lg)',
                  color: 'var(--text-white)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
                }}
              >
                <p style={{ margin: 0, lineHeight: 1.5 }}>
                  {message.text}
                </p>
                <p 
                  className="message-time"
                  style={{
                    fontSize: '0.75rem',
                    marginTop: 'var(--spacing-xs)',
                    opacity: 0.7,
                    textAlign: message.sender === 'user' ? 'right' : 'left'
                  }}
                >
                  {formatTime(message.timestamp)}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {loading && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="typing-indicator"
            style={{
              alignSelf: 'flex-start',
              maxWidth: '70%'
            }}
          >
            <div
              className="typing-bubble"
              style={{
                background: 'var(--glass-bg)',
                border: '1px solid var(--glass-border)',
                borderRadius: 'var(--radius-lg) var(--radius-lg) var(--radius-lg) var(--radius-sm)',
                padding: 'var(--spacing-md) var(--spacing-lg)',
                backdropFilter: 'blur(10px)'
              }}
            >
              <div className="flex items-center gap-sm">
                <div className="typing-dots">
                  <div 
                    className="dot"
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: 'var(--text-light)',
                      animation: 'typing 1.4s infinite ease-in-out'
                    }}
                  />
                  <div 
                    className="dot"
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: 'var(--text-light)',
                      animation: 'typing 1.4s infinite ease-in-out 0.2s'
                    }}
                  />
                  <div 
                    className="dot"
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      background: 'var(--text-light)',
                      animation: 'typing 1.4s infinite ease-in-out 0.4s'
                    }}
                  />
                </div>
                <span style={{ color: 'var(--text-light)', fontSize: '0.875rem' }}>
                  Typing...
                </span>
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div 
        className="message-input-container"
        style={{
          padding: 'var(--spacing-lg)',
          borderTop: '1px solid var(--glass-border)',
          background: 'rgba(255, 255, 255, 0.05)'
        }}
      >
        <form onSubmit={handleSendMessage} className="flex gap-md">
          <div className="flex-1">
            <ModernInput
              value={newMessage}
              onChange={handleTyping}
              placeholder="Type your message..."
              disabled={loading}
              icon={
                <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              }
            />
          </div>
          <ModernButton
            type="submit"
            variant="primary"
            disabled={!newMessage.trim() || loading}
            icon={
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            }
          >
            Send
          </ModernButton>
        </form>
      </div>

      <style jsx>{`
        @keyframes typing {
          0%, 60%, 100% {
            transform: translateY(0);
            opacity: 0.4;
          }
          30% {
            transform: translateY(-10px);
            opacity: 1;
          }
        }
        
        .typing-dots {
          display: flex;
          gap: 4px;
        }
      `}</style>
    </div>
  );
};

export default ChatWindow; 