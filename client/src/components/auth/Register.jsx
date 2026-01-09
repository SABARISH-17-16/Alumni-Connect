import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student"); 
  const [college, setCollege] = useState(""); // Stores the College ID
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  
  const { signup } = useAuth();
  const navigate = useNavigate();

  // --- THE 5 REGISTERED COLLEGES (SaaS Database) ---
  const COLLEGES = [
    { id: 'sns_tech', name: 'SNS College of Technology', isPartner: true },
    { id: 'psg_tech', name: 'PSG College of Technology', isPartner: true },
    { id: 'anna_univ', name: 'Anna University', isPartner: true },
    { id: 'iit_madras', name: 'IIT Madras', isPartner: true },
    { id: 'vit_vellore', name: 'VIT Vellore', isPartner: true },
    { id: 'other', name: 'Other / Non-Partner College', isPartner: false }
  ];

  const selectedCollegeData = COLLEGES.find(c => c.id === college);

  async function handleRegister(e) {
    e.preventDefault();

    if (!college) {
      return setError("Please select your college.");
    }

    try {
      setError("");
      setLoading(true);

      // --- SAAS LOGIC ---
      // If they pick a Partner College, they get "Verified" status automatically.
      const isVerifiedStudent = selectedCollegeData?.isPartner || false;

      // We pass the college data to the 'signup' function safely
      await signup(email, password, role, { 
        collegeId: college,
        collegeName: selectedCollegeData?.name,
        isVerified: isVerifiedStudent, 
        plan: isVerifiedStudent ? 'premium' : 'free'
      });

      alert("🎉 Account Created! Welcome to " + selectedCollegeData?.name);
      navigate('/'); 
    } catch (err) {
      console.error(err);
      if (err.code === 'auth/email-already-in-use') {
         setError("Email already in use. Please Log In.");
      } else {
         setError("Error: " + err.message);
      }
    }
    setLoading(false);
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f3f4f6', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '450px', width: '100%', padding: '2rem', background: 'white', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.8rem', color: '#2563eb', fontWeight: 'bold' }}>Join Alumni Connect 🎓</h2>
          <p style={{ color: '#6b7280' }}>Create your account to connect.</p>
        </div>

        {error && <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.75rem', borderRadius: '6px', marginBottom: '1rem', fontSize: '0.9rem' }}>{error}</div>}

        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* ROLE BUTTONS */}
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
            <label style={{ flex: 1, cursor: 'pointer', padding: '0.8rem', border: role === 'student' ? '2px solid #2563eb' : '1px solid #e5e7eb', borderRadius: '8px', textAlign: 'center', background: role === 'student' ? '#eff6ff' : 'white', color: role === 'student' ? '#1d4ed8' : '#6b7280', fontWeight: 'bold' }}>
              <input type="radio" name="role" checked={role === 'student'} onChange={() => setRole('student')} style={{ display: 'none' }} />
              Student
            </label>
            <label style={{ flex: 1, cursor: 'pointer', padding: '0.8rem', border: role === 'alumni' ? '2px solid #2563eb' : '1px solid #e5e7eb', borderRadius: '8px', textAlign: 'center', background: role === 'alumni' ? '#eff6ff' : 'white', color: role === 'alumni' ? '#1d4ed8' : '#6b7280', fontWeight: 'bold' }}>
              <input type="radio" name="role" checked={role === 'alumni'} onChange={() => setRole('alumni')} style={{ display: 'none' }} />
              Alumni
            </label>
          </div>

          {/* --- COLLEGE DROPDOWN --- */}
          <div>
            <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold', color: '#374151' }}>Select Your Campus</label>
            <select 
              value={college} 
              onChange={(e) => setCollege(e.target.value)}
              required
              style={{ width: '100%', padding: '0.8rem', borderRadius: '6px', border: '1px solid #d1d5db', background: 'white', fontSize: '1rem' }}
            >
              <option value="" disabled>-- Choose College --</option>
              {COLLEGES.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          {/* DYNAMIC BADGE */}
          {selectedCollegeData && (
             <div style={{ padding: '0.75rem', borderRadius: '6px', background: selectedCollegeData.isPartner ? '#ecfdf5' : '#fef2f2', border: selectedCollegeData.isPartner ? '1px solid #10b981' : '1px solid #f87171', color: selectedCollegeData.isPartner ? '#065f46' : '#991b1b', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
               <span style={{ fontSize: '1.2rem' }}>{selectedCollegeData.isPartner ? '✅' : '⚠️'}</span>
               {selectedCollegeData.isPartner 
                 ? <span><strong>Partner College:</strong> Full Access Enabled!</span>
                 : <span><strong>External Student:</strong> Standard Access Only.</span>
               }
             </div>
          )}

          <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db' }} />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #d1d5db' }} />

          <button disabled={loading} type="submit" style={{ marginTop: '1rem', padding: '0.8rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', opacity: loading ? 0.7 : 1 }}>
            {loading ? 'Creating Account...' : 'Register'}
          </button>
        </form>

        <div style={{ marginTop: '1.5rem', textAlign: 'center', fontSize: '0.9rem' }}>
          Already have an account? <Link to="/login" style={{ color: '#2563eb', fontWeight: 'bold', textDecoration: 'none' }}>Log In</Link>
        </div>
      </div>
    </div>
  );
}