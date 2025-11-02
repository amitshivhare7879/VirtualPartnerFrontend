// virtual-partner-frontend/src/ChatScreen.js
import React, { useState } from 'react';
import axios from 'axios';
// REPLACE this URL with your saved Render Backend URL
const API_URL = process.env.REACT_APP_API_URL; 

function ChatScreen({ user }) {
  // Use user.chat_history if loaded from session, otherwise start empty
  const [messages, setMessages] = useState(user.chat_history || []);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = { sender: 'user', content: input, id: Date.now() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      // 1. Send message to your deployed Render API
      const response = await axios.post(`${API_URL}/api/chat/${user.user_id}`, { message: input });
      
      // 2. Simulate typing delay for real-time feel
      setTimeout(() => {
        const partnerMessage = { 
          sender: 'partner', 
          content: response.data.message, 
          id: Date.now() + 1 
        };
        setMessages(prev => [...prev, partnerMessage]);
        setIsTyping(false);
      }, 1500); 

    } catch (e) {
      console.error("Chat error:", e);
      setIsTyping(false);
    }
  };

  return (
    <div className="chat-interface">
      <header className="chat-header">
        <h2>{user.partner_name} 💜</h2>
        <p style={{ fontSize: '0.8em', color: '#888' }}>
          Chatting as: {user.user_id.substring(0, 8)}...
        </p>
      </header>

      <div className="message-list-container">
        {messages.map(msg => (
          <div 
            key={msg.id} 
            className={`message-bubble ${msg.sender === 'user' ? 'user' : 'partner'}`}
          >
            {msg.content}
          </div>
        ))}
        {isTyping && <div className="typing-indicator">{user.partner_name} is typing...</div>}
      </div>

      <form onSubmit={sendMessage} className="chat-input-area">
        <input 
          type="text"
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Type your message..."
          disabled={isTyping}
        />
        <button type="submit" disabled={isTyping}>Send</button>
      </form>
    </div>
  );
}

export default ChatScreen;