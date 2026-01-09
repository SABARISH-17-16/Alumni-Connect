import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { doc, getDoc, updateDoc } from 'firebase/firestore'; 
import { db } from '../../services/firebase';

export default function UserProfile() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  
  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    jobTitle: '', 
    bio: '',
    linkedin: '',
    role: 'student'
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // FETCH PROFILE
  useEffect(() => {
    async function fetchProfile() {
      if (currentUser) {
        const docRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setProfile({ ...docSnap.data() });
        }
        setLoading(false);
      }
    }
    fetchProfile();
  }, [currentUser]);

  // SAVE PROFILE
  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    try {
      const docRef = doc(db, "users", currentUser.uid);
      await updateDoc(docRef, {
        name: profile.name,
        phone: profile.phone,
        company: profile.company,
        jobTitle: profile.jobTitle,
        bio: profile.bio,
        linkedin: profile.linkedin
      });
      alert("✅ Profile Updated Successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert("Error updating profile.");
    }
    setSaving(false);
  }

  if (loading) return <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Profile...</div>;

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', padding: '2rem', fontFamily: 'sans-serif' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto', background: 'white', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
        
        {/* HEADER */}
        <div style={{ background: 'linear-gradient(to right, #2563eb, #4f46e5)', padding: '2rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <div>
             <h1 style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: 0 }}>Edit Profile</h1>
             <p style={{ opacity: 0.8, marginTop: '5px' }}>Keep your details updated for the network.</p>
           </div>
           <button onClick={() => navigate('/')} style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.2)', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Back to Dashboard</button>
        </div>

        <form onSubmit={handleSave} style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* AVATAR & SYSTEM INFO */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #e2e8f0' }}>
            <div style={{ width: '70px', height: '70px', background: '#e0e7ff', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3730a3', fontSize: '1.8rem', fontWeight: 'bold' }}>
              {profile.name ? profile.name[0].toUpperCase() : 'U'}
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{profile.email}</h3>
              <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.3rem' }}>
                <span style={{ fontSize: '0.8rem', background: '#f1f5f9', padding: '2px 8px', borderRadius: '4px', textTransform: 'capitalize', color: '#64748b', fontWeight: 'bold' }}>
                   System Role: {profile.role}
                </span>
                {profile.isVerified && <span style={{ fontSize: '0.8rem', background: '#dcfce7', color: '#166534', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' }}>✅ Verified</span>}
              </div>
            </div>
          </div>

          {/* FORM FIELDS */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={labelStyle}>Full Name</label>
              <input type="text" value={profile.name || ''} onChange={(e) => setProfile({...profile, name: e.target.value})} style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Phone Number</label>
              <input type="text" value={profile.phone || ''} onChange={(e) => setProfile({...profile, phone: e.target.value})} style={inputStyle} placeholder="+91..." />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div>
              <label style={labelStyle}>Current Company / College</label>
              <input type="text" value={profile.company || ''} onChange={(e) => setProfile({...profile, company: e.target.value})} style={inputStyle} placeholder="e.g. Google" />
            </div>
            <div>
              <label style={labelStyle}>Job Title / Major</label>
              <input type="text" value={profile.jobTitle || ''} onChange={(e) => setProfile({...profile, jobTitle: e.target.value})} style={inputStyle} placeholder="e.g. Senior Product Manager" />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Bio / Summary</label>
            <textarea rows="3" value={profile.bio || ''} onChange={(e) => setProfile({...profile, bio: e.target.value})} style={inputStyle} placeholder="Tell us about your experience..." />
          </div>

          <div>
            <label style={labelStyle}>LinkedIn URL</label>
            <input type="text" value={profile.linkedin || ''} onChange={(e) => setProfile({...profile, linkedin: e.target.value})} style={inputStyle} placeholder="https://linkedin.com/in/..." />
          </div>

          <button type="submit" disabled={saving} style={{ padding: '1rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1rem', fontWeight: 'bold', cursor: 'pointer', opacity: saving ? 0.7 : 1, marginTop: '1rem' }}>
            {saving ? 'Saving...' : 'Save Profile Changes'}
          </button>

        </form>
      </div>
    </div>
  );
}

const labelStyle = { display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#374151', fontSize: '0.9rem' };
const inputStyle = { width: '100%', padding: '0.75rem', borderRadius: '6px', border: '1px solid #cbd5e1', fontSize: '1rem', boxSizing: 'border-box' };