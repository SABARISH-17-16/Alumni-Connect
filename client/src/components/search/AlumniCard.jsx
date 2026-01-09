export default function AlumniCard({ alumni, status, onAction }) {
  // status can be: 'none' (default), 'pending', 'connected'

  return (
    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#1e293b', margin: 0 }}>{alumni.name}</h3>
          {alumni.isVerified && (
            <span title="Official Verified Alumni" style={{ cursor: 'help', fontSize: '1rem' }}>
              🔵 <span style={{fontSize: '0.7rem', color: '#2563eb', fontWeight: 'bold', verticalAlign: 'middle'}}>Verified</span>
            </span>
          )}
        </div>

        <p style={{ color: '#2563eb', fontWeight: '500', marginTop: '0.2rem' }}>{alumni.company}</p>
        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{alumni.role} • {alumni.experience} Years Exp.</p>
        
        <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
          {alumni.skills?.map(skill => (
            <span key={skill} style={{ background: '#f1f5f9', padding: '0.25rem 0.5rem', borderRadius: '4px', fontSize: '0.8rem', color: '#475569' }}>
              {skill}
            </span>
          ))}
        </div>
      </div>
      
      {/* SMART BUTTON LOGIC */}
      <button 
        onClick={() => onAction(alumni)}
        disabled={status === 'pending'}
        style={{ 
          padding: '0.75rem 1.5rem', 
          background: status === 'connected' ? '#2563eb' : (status === 'pending' ? '#94a3b8' : 'white'), 
          color: status === 'connected' ? 'white' : (status === 'pending' ? 'white' : '#2563eb'), 
          border: status === 'connected' || status === 'pending' ? 'none' : '1px solid #2563eb',
          borderRadius: '6px', 
          fontWeight: 'bold', 
          cursor: status === 'pending' ? 'default' : 'pointer',
          transition: 'all 0.2s',
          minWidth: '120px'
        }}
      >
        {status === 'connected' ? 'Message 💬' : (status === 'pending' ? 'Pending 🕒' : 'Connect +')}
      </button>
    </div>
  );
}