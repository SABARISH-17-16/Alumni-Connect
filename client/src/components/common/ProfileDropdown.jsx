import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function ProfileDropdown({ user, role, onLogout }) {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // Get first letter for Avatar
  const initial = user?.email ? user.email[0].toUpperCase() : 'U';

  return (
    <div style={{ position: 'relative' }}>
      
      {/* 1. THE TRIGGER (Name + Avatar) */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', cursor: 'pointer', padding: '0.5rem', borderRadius: '8px', transition: 'background 0.2s', background: isOpen ? 'rgba(255,255,255,0.1)' : 'transparent' }}
      >
        <div style={{ textAlign: 'right', color: 'white' }}>
          <div style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{user?.displayName || "User"}</div>
          <div style={{ fontSize: '0.75rem', opacity: 0.8, textTransform: 'capitalize' }}>{role}</div>
        </div>
        
        <div style={{ width: '40px', height: '40px', background: 'white', color: '#2563eb', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '1.2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
          {initial}
        </div>
      </div>

      {/* 2. THE POPUP MENU */}
      {isOpen && (
        <>
          {/* Invisible Backdrop to close menu when clicking outside */}
          <div onClick={() => setIsOpen(false)} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 999 }} />

          <div style={{ position: 'absolute', top: '120%', right: 0, width: '280px', background: 'white', borderRadius: '12px', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)', padding: '1.5rem', zIndex: 1000, border: '1px solid #e5e7eb', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
            
            {/* Big Avatar */}
            <div style={{ width: '80px', height: '80px', background: '#f3f4f6', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', color: '#6b7280', fontWeight: 'bold' }}>
              {initial}
            </div>

            {/* Info */}
            <div style={{ textAlign: 'center' }}>
              <h3 style={{ margin: 0, color: '#1f2937' }}>{user?.email?.split('@')[0]}</h3>
              <p style={{ margin: '0.25rem 0 0 0', color: '#6b7280', fontSize: '0.9rem' }}>{user?.email}</p>
              <span style={{ display: 'inline-block', marginTop: '0.5rem', padding: '0.25rem 0.75rem', background: role === 'alumni' ? '#dcfce7' : '#dbeafe', color: role === 'alumni' ? '#166534' : '#1e40af', borderRadius: '99px', fontSize: '0.75rem', fontWeight: 'bold', textTransform: 'uppercase' }}>
                {role} Account
              </span>
            </div>

            <hr style={{ width: '100%', border: 'none', borderTop: '1px solid #e5e7eb' }} />

            {/* Actions */}
            <button 
              onClick={() => navigate('/profile')}
              style={{ width: '100%', padding: '0.75rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              View Full Profile
            </button>
            
            <button 
              onClick={onLogout}
              style={{ width: '100%', padding: '0.75rem', background: 'transparent', color: '#ef4444', border: '1px solid #fee2e2', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}
            >
              Log Out
            </button>

          </div>
        </>
      )}
    </div>
  );
}