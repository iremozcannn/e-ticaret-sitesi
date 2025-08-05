import React, { useState } from 'react';
import './App.css';

function App() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Merhaba! Shopmind Akıllı Asistan’a hoş geldin. Sana nasıl yardımcı olabilirim?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (input.trim() === '') return;

    const newMessages = [...messages, { sender: 'user', text: input }];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
      });

      const data = await response.json();
      setMessages(prev => [...prev, { sender: 'bot', text: data.reply }]);
    } catch {
      setMessages(prev => [...prev, { sender: 'bot', text: 'Bir hata oluştu.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1 style={{
        color: '#e91e63',
        fontFamily: 'Georgia, cursive',
        textAlign: 'center',
        fontSize: '32px',
        marginBottom: '20px'
      }}>
        🛍️✨ Shopmind Akıllı Asistan ✨🛍️
      </h1>

      <div className="chat-window">
        {messages.map((msg, i) => (
          <div key={i} className={`message ${msg.sender}`}>
            {msg.text}
          </div>
        ))}
        {loading && <div className="message bot">Yanıt yazılıyor...</div>}
      </div>

      <div className="input-area">
        <input
          type="text"
          placeholder="Mesajınızı yazın..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend}>Gönder</button>
      </div>
    </div>
  );
}

export default App;
