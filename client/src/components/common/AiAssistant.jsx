import { useState, useRef, useEffect } from 'react';

export default function AiAssistant({ onClose }) {
  const [messages, setMessages] = useState([
    { sender: 'ai', text: "Hello! I'm your AI Career Coach. 🤖\n\nI can help you with:\n1. **Resume Reviews**\n2. **Company Roadmaps** (e.g., 'How to crack Google?')\n3. **Interview Tips**\n\nWhat's on your mind?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  function handleSend(e) {
    e.preventDefault();
    if (!input.trim()) return;

    // 1. Add User Message
    const userText = input;
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInput("");
    setIsTyping(true);

    // 2. GENERATE SMART RESPONSE (The Logic)
    setTimeout(() => {
      let aiResponse = "";
      const lowerInput = userText.toLowerCase();

      if (lowerInput.includes("google") || lowerInput.includes("microsoft") || lowerInput.includes("faang")) {
        aiResponse = "**🚀 Roadmap to FAANG (Google, Microsoft, etc.):**\n\n1. **DSA is King:** Master Arrays, Trees, and Graphs (LeetCode Medium/Hard).\n2. **Projects:** Build 1-2 Scalable Systems (e.g., a Chat App or E-commerce).\n3. **System Design:** Learn Load Balancing and Caching.\n4. **Referrals:** Use this app to ask Alumni for referrals!\n\n*Would you like a resume template for this?*";
      } 
      else if (lowerInput.includes("resume") || lowerInput.includes("cv")) {
        aiResponse = "**📝 Resume Tips for Freshers:**\n\n• **One Page Only:** Recruiters spend 6 seconds per resume.\n• **Action Verbs:** Start bullets with 'Built', 'Optimized', 'Designed'.\n• **Metrics:** Don't say 'Fixed bugs'. Say 'Reduced latency by 40%'.\n• **ATS Friendly:** Avoid fancy columns or graphics.";
      } 
      else if (lowerInput.includes("roadmap") || lowerInput.includes("learn") || lowerInput.includes("start")) {
        aiResponse = "**🗺️ General Full Stack Roadmap:**\n\n1. **Frontend:** HTML, CSS, React, Tailwind.\n2. **Backend:** Node.js, Express, MongoDB.\n3. **Tools:** Git, GitHub, Postman.\n4. **Deploy:** Vercel or Netlify.\n\n*Start building small projects today!*";
      } 
      else {
        aiResponse = "That's a great question! To help you better, try asking about:\n\n• **'Roadmap for Google'**\n• **'Resume Tips'**\n• **'Interview Prep'**";
      }

      setMessages(prev => [...prev, { sender: 'ai', text: aiResponse }]);
      setIsTyping(false);
    }, 1500); // 1.5s delay to look like it's "thinking"
  }

  // Helper to render bold text
  const renderText = (text) => {
    return text.split('\n').map((line, i) => (
      <div key={i} style={{ minHeight: '1.2em' }}>
        {line.split('**').map((part, index) => 
          index % 2 === 1 ? <strong key={index}>{part}</strong> : part
        )}
      </div>
    ));
  };

  return (
    <div style={{ position: 'fixed', bottom: '2rem', right: '2rem', width: '380px', height: '600px', background: 'white', borderRadius: '16px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', display: 'flex', flexDirection: 'column', zIndex: 2000, overflow: 'hidden', border: '1px solid #e2e8f0' }}>
      
      {/* Header */}
      <div style={{ background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)', padding: '1.5rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ fontSize: '2rem' }}>🤖</div>
          <div>
            <h3 style={{ margin: 0, fontWeight: 'bold' }}>Career AI</h3>
            <p style={{ margin: 0, fontSize: '0.8rem', opacity: 0.9 }}>Powered by Alumni Data</p>
          </div>
        </div>
        <button onClick={onClose} style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', width: '30px', height: '30px', borderRadius: '50%', cursor: 'pointer' }}>×</button>
      </div>

      {/* Chat Area */}
      <div style={{ flex: 1, padding: '1rem', overflowY: 'auto', background: '#f8fafc', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{ 
            alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
            maxWidth: '85%',
            background: msg.sender === 'user' ? '#4f46e5' : 'white',
            color: msg.sender === 'user' ? 'white' : '#1e293b',
            padding: '1rem',
            borderRadius: '12px',
            borderBottomRightRadius: msg.sender === 'user' ? '2px' : '12px',
            borderTopLeftRadius: msg.sender === 'ai' ? '2px' : '12px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            fontSize: '0.95rem',
            lineHeight: '1.5'
          }}>
            {renderText(msg.text)}
          </div>
        ))}
        {isTyping && (
          <div style={{ alignSelf: 'flex-start', background: 'white', padding: '0.5rem 1rem', borderRadius: '12px', color: '#64748b', fontSize: '0.8rem' }}>
            AI is thinking...
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSend} style={{ padding: '1rem', background: 'white', borderTop: '1px solid #e2e8f0', display: 'flex', gap: '0.5rem' }}>
        <input 
          autoFocus
          placeholder="Ask me about companies or resumes..." 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          style={{ flex: 1, padding: '0.8rem', borderRadius: '8px', border: '1px solid #cbd5e1', outline: 'none' }}
        />
        <button type="submit" style={{ background: '#4f46e5', color: 'white', border: 'none', borderRadius: '8px', padding: '0 1.2rem', cursor: 'pointer', fontWeight: 'bold' }}>
          Ask
        </button>
      </form>
    </div>
  );
}