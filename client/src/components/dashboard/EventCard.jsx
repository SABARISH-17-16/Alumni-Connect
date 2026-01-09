import { useState } from 'react';

export default function EventCard({ event }) {
  const [isGoing, setIsGoing] = useState(false);
  const [attendees, setAttendees] = useState(event.attendees);

  function handleRSVP() {
    if (isGoing) {
      setAttendees(prev => prev - 1);
      setIsGoing(false);
    } else {
      setAttendees(prev => prev + 1);
      setIsGoing(true);
      alert(`🎉 You are now registered for "${event.title}"!`);
    }
  }

  return (
    <div style={{ background: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column' }}>
      
      {/* Date Banner */}
      <div style={{ background: '#4f46e5', color: 'white', padding: '0.5rem 1rem', fontSize: '0.9rem', fontWeight: 'bold', display: 'flex', justifyContent: 'space-between' }}>
        <span>📅 {event.date}</span>
        <span>📍 {event.location}</span>
      </div>

      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ margin: '0 0 0.5rem 0', color: '#1f2937', fontSize: '1.2rem' }}>{event.title}</h3>
        <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem', lineHeight: '1.5' }}>{event.description}</p>
        
        {/* Speaker / Host Info */}
        <div style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: '#e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem' }}>🎤</div>
          <span style={{ fontSize: '0.9rem', color: '#475569', fontWeight: '500' }}>Host: {event.host}</span>
        </div>

        <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #f1f5f9', paddingTop: '1rem' }}>
          <span style={{ fontSize: '0.9rem', color: '#64748b' }}>
            <strong>{attendees}</strong> people going
          </span>
          
          <button 
            onClick={handleRSVP}
            style={{ 
              padding: '0.5rem 1.5rem', 
              borderRadius: '6px', 
              border: 'none', 
              fontWeight: 'bold', 
              cursor: 'pointer',
              background: isGoing ? '#dcfce7' : '#2563eb',
              color: isGoing ? '#166534' : 'white',
              transition: 'all 0.2s'
            }}
          >
            {isGoing ? '✅ Registered' : 'RSVP Now'}
          </button>
        </div>
      </div>
    </div>
  );
}