import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
// ✅ IMPORT THE SEEDING LOGIC FROM YOUR FILE
import { seedHighQualityData } from '../../utils/seedDatabase'; 

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false); 
  
  const { login } = useAuth();
  const navigate = useNavigate();

  // ✅ ACTION FOR THE GENERATE BUTTON
  async function handleSeedData() {
    try {
      setIsSeeding(true);
      // This must match exactly what appears in your Student Profile
      await seedHighQualityData("SNS College of Technology"); 
    } catch (err) {
      console.error("Seeding Error:", err);
      alert("Seeding failed. Check console.");
    } finally {
      setIsSeeding(false);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      setError('');
      setLoading(true);
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError('Failed to log in. Please check your email and password.');
    }
    setLoading(false);
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f3f4f6' }}>
      <div style={{ maxWidth: '400px', width: '100%', background: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h2 style={{ textAlign: 'center', marginBottom: '1.5rem', color: '#1e293b' }}>Log In</h2>
        
        {error && <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.75rem', borderRadius: '4px', marginBottom: '1rem', textAlign: 'center' }}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4b5563' }}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db' }} />
          </div>
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', color: '#4b5563' }}>Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ width: '100%', padding: '0.75rem', borderRadius: '4px', border: '1px solid #d1d5db' }} />
          </div>
          <button type="submit" disabled={loading} style={{ marginTop: '1rem', padding: '0.75rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
            {loading ? 'Logging In...' : 'Log In'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem' }}>
          Need an account? <Link to="/register" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 'bold' }}>Sign Up</Link>
        </div>

        {/* ✅ ADD THIS ADMIN BUTTON SECTION AT THE BOTTOM */}
        <div style={{ marginTop: '2rem', borderTop: '1px solid #e5e7eb', paddingTop: '1.5rem', textAlign: 'center' }}>
          <p style={{ fontSize: '0.75rem', color: '#6b7280', marginBottom: '0.5rem', fontWeight: 'bold' }}>ADMIN DATA TOOLS</p>
          <button 
            type="button" 
            onClick={handleSeedData}
            disabled={isSeeding}
            style={{ 
              width: '100%', 
              padding: '0.6rem', 
              background: '#10b981', 
              color: 'white', 
              border: 'none', 
              borderRadius: '6px', 
              cursor: 'pointer', 
              fontWeight: 'bold',
              opacity: isSeeding ? 0.6 : 1 
            }}
          >
            {isSeeding ? 'Generating 23 Alumni...' : '🚀 Generate 23 Perfect Alumni'}
          </button>
        </div>
      </div>
    </div>
  );
}