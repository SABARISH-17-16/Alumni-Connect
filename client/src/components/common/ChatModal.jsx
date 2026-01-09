import { useState, useEffect, useRef } from 'react';

export default function ChatModal({ alumni, onClose }) {
  const [messages, setMessages] = useState([
    { sender: 'alumni', text: `Hi! I see you're interested in ${alumni.company}. Feel free to drop a message, I'll reply when I'm free.` }
  ]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend(e) {
    e.preventDefault();
    if (!newMessage.trim()) return;

    // 1. Add Student Message
    setMessages(prev => [...prev, { sender: 'student', text: newMessage }]);
    setNewMessage("");

    // 2. Select an Engaging System Response
    const responses = [
      `🚀 Message delivered! ${alumni.name} is currently at work, but they usually respond to students in the evenings. We've sent them a notification!`,
      `👋 Thanks for connecting! ${alumni.name} is away right now. Don't worry, your message is queued and they'll see it as soon as they log in.`,
      `🌟 Great initiative! ${alumni.name} is busy at the moment. While you wait, make sure your profile is updated so they can help you better!`
    ];
    
    // Pick a random response
    const randomResponse = responses[Math.floor(Math.random() * responses.length)];

    // 3. Add System Message with a slight natural delay
    setTimeout(() => {
      setMessages(prev => [...prev, { 
        sender: 'system', 
        text: randomResponse 
      }]);
    }, 800); 
  }

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: 'white', width: '400px', height: '500px', borderRadius: '12px', display: 'flex', flexDirection: 'column', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
        
        {/* Header with "Away" Status */}
        <div style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#f8fafc', borderTopLeftRadius: '12px', borderTopRightRadius: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '40px', height: '40px', background: '#cbd5e1', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
              {alumni.name[0]}
            </div>
            <div>
              <h3 style={{ fontSize: '1rem', fontWeight: 'bold', margin: 0 }}>{alumni.name}</h3>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                <span style={{ height: '8px', width: '8px', borderRadius: '50%', background: '#f59e0b', display: 'inline-block' }}></span>
                <p style={{ fontSize: '0.8rem', color: '#64748b', margin: 0 }}>Away / Working</p>
              </div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#64748b' }}>×</button>
        </div>

        {/* Messages Area */}
        <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '0.75rem', background: '#f1f5f9' }}>
          {messages.map((msg, index) => (
            <div key={index} style={{ 
              alignSelf: msg.sender === 'student' ? 'flex-end' : (msg.sender === 'system' ? 'center' : 'flex-start'),
              background: msg.sender === 'student' ? '#2563eb' : (msg.sender === 'system' ? 'transparent' : 'white'),
              color: msg.sender === 'student' ? 'white' : (msg.sender === 'system' ? '#64748b' : '#1e293b'),
              padding: msg.sender === 'system' ? '0.5rem' : '0.75rem 1rem',
              borderRadius: '1rem',
              maxWidth: msg.sender === 'system' ? '90%' : '80%',
              fontSize: msg.sender === 'system' ? '0.85rem' : '1rem',
              textAlign: msg.sender === 'system' ? 'center' : 'left',
              borderBottomRightRadius: msg.sender === 'student' ? '4px' : '1rem',
              borderTopLeftRadius: msg.sender === 'alumni' ? '4px' : '1rem',
              boxShadow: msg.sender === 'system' ? 'none' : '0 1px 2px rgba(0,0,0,0.05)',
              fontStyle: msg.sender === 'system' ? 'italic' : 'normal',
              border: msg.sender === 'system' ? '1px dashed #cbd5e1' : 'none',
              marginTop: msg.sender === 'system' ? '0.5rem' : '0'
            }}>
              {msg.text}
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} style={{ padding: '1rem', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '0.5rem' }}>
          <input 
            type="text" 
            placeholder="Type your message..." 
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            style={{ flex: 1, padding: '0.75rem', borderRadius: '99px', border: '1px solid #cbd5e1', outline: 'none' }}
          />
          <button type="submit" style={{ background: '#2563eb', color: 'white', border: 'none', width: '40px', height: '40px', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            ➤
          </button>
        </form>

      </div>
    </div>
  );
}