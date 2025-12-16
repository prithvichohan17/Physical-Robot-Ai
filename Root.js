import React, { useState, useEffect } from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';

// Floating chat widget component
const FloatingChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle chat widget visibility
  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  // Close chat widget when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      const chatContainer = document.getElementById('chat-widget-container');
      const chatButton = document.getElementById('chat-widget-button');

      if (isOpen && chatContainer && !chatContainer.contains(event.target) &&
          !chatButton.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <BrowserOnly>
      {() => {
        // This content will only render in the browser
        return (
          <div style={{ position: 'fixed', bottom: '20px', right: '20px', zIndex: 1000 }}>
            {/* Chat Button */}
            <button
              id="chat-widget-button"
              onClick={toggleChat}
              style={{
                width: '60px',
                height: '60px',
                borderRadius: '50%',
                backgroundColor: '#10a37f',
                color: 'white',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                fontSize: '24px',
                fontWeight: 'bold',
              }}
              aria-label="Open chat"
            >
              💬
            </button>

            {/* Chat Container - only visible when open */}
            {isOpen && (
              <div
                id="chat-widget-container"
                style={{
                  position: 'absolute',
                  bottom: '70px',
                  right: '0',
                  width: '380px',
                  height: '500px',
                  backgroundColor: 'white',
                  borderRadius: '12px',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
                  overflow: 'hidden',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                <div
                  style={{
                    backgroundColor: '#10a37f',
                    color: 'white',
                    padding: '12px 16px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <span>AI Assistant</span>
                  <button
                    onClick={toggleChat}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'white',
                      fontSize: '20px',
                      cursor: 'pointer',
                      padding: '0',
                      width: '24px',
                      height: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    ×
                  </button>
                </div>

                {/* Placeholder for OpenAI ChatGPT integration */}
                <div
                  style={{
                    flex: 1,
                    padding: '16px',
                    overflowY: 'auto',
                    backgroundColor: '#f9fafb',
                    display: 'flex',
                    flexDirection: 'column',
                  }}
                >
                  <div style={{ marginBottom: '12px', textAlign: 'center' }}>
                    <p>To integrate the OpenAI ChatGPT widget:</p>
                    <ol style={{ textAlign: 'left', fontSize: '14px' }}>
                      <li>Add your API key</li>
                      <li>Provide your workflow ID</li>
                      <li>Include the OpenAI ChatGPT script</li>
                    </ol>
                  </div>

                  <div style={{
                    marginTop: 'auto',
                    padding: '12px',
                    backgroundColor: '#e9ecef',
                    borderRadius: '8px',
                    fontSize: '12px',
                    fontStyle: 'italic'
                  }}>
                    This is a placeholder. Once you provide your OpenAI API key and workflow ID, we can integrate the actual ChatGPT widget.
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      }}
    </BrowserOnly>
  );
};

// Root component that wraps the entire app
const Root = ({ children }) => {
  return (
    <>
      {children}
      <FloatingChatWidget />
    </>
  );
};

export default Root;