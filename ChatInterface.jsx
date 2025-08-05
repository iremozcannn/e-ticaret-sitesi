import React, { useState } from 'react';
import axios from 'axios';
import './ChatInterface.css';

const ChatInterface = () => {
  const [message, setMessage] = useState('');
  const [chatLog, setChatLog] = useState([]);

  const handleSend = async () => {
    if (!message.trim()) return;

    const updatedChat = [...chatLog, { type: 'user', text: message }];
    setChatLog(updatedChat);
    setMessage('');

    try {
      const res = await axios.post('http://localhost:5000/api/chatbot', { message });
      const reply = res.data.reply;
      setChatLog([...updatedChat, { type: 'bot', text: reply }]);
    } catch (err) {
      setChatLog([...updatedChat, { type: 'bot', text: 'Bir hata oluştu 😔' }]);
    }
  };

  return (
    <div className="chat-container">
      <h2>💬 Pembeli Asistan</h2>
      <div className="chat-box">
        {chatLog.map((chat, i) => (
          <div key={i} className={`chat-message ${chat.type}`}>
            <strong>{chat.type === 'user' ? 'Sen' : 'Asistan'}:</strong> {chat.text}
          </div>
        ))}
      </div>
      <div className="input-area">
        <input
          type="text"
          value={message}
          placeholder="Bir şeyler yaz..."
          onChange={(e) => setMessage(e.target.value)}
        />
        <button onClick={handleSend}>Gönder</button>
      </div>
    </div>
  );
};

export default ChatInterface;
