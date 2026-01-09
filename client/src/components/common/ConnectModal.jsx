import { useState } from 'react';

export default function ConnectModal({ alumni, onClose, onSend }) {
  const [note, setNote] = useState("");

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
      <div style={{ background: 'white', width: '400px', padding: '1.5rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '1rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}>
        
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '1.2rem', color: '#1e293b' }}>Connect with {alumni.name}</h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#64748b' }}>×</button>
        </div>

        <p style={{ color: '#64748b', fontSize: '0.9rem', margin: 0 }}>
          Alumni are more likely to accept if you include a personal note explaining why you'd like to connect.
        </p>

        {/* Text Area */}
        <textarea 
          rows="4"
          placeholder={`Ex: Hi ${alumni.name}, I'm a student at [College]. I see you're working at ${alumni.company} and I'd love to ask about your experience there...`}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid #cbd5e1', fontFamily: 'inherit', resize: 'none' }}
        />

        {/* Buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.5rem', marginTop: '0.5rem' }}>
          <button onClick={onClose} style={{ padding: '0.5rem 1rem', border: '1px solid #cbd5e1', background: 'white', borderRadius: '6px', cursor: 'pointer', color: '#475569' }}>Cancel</button>
          <button 
            onClick={() => onSend(note)} 
            style={{ padding: '0.5rem 1rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Send Invitation
          </button>
        </div>

      </div>
    </div>
  );
}