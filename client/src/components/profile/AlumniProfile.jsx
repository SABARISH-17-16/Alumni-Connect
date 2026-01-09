import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { doc, getDoc, updateDoc } from 'firebase/firestore';
import { db } from '../../services/firebase';
import { useNavigate } from 'react-router-dom';

export default function UserProfile() {
  const { currentUser } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [userData, setUserData] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    async function fetchProfile() {
      if (currentUser) {
        try {
          const docRef = doc(db, "users", currentUser.uid);
          const docSnap = await getDoc(docRef);
          if (docSnap.exists()) {
            const data = docSnap.data();
            setUserData(data);
            setFormData(data);
          }
        } catch (e) {
          console.error("Error fetching profile:", e);
        }
      }
      setLoading(false);
    }
    fetchProfile();
  }, [currentUser]);

  async function handleSave() {
    try {
      const docRef = doc(db, "users", currentUser.uid);
      await updateDoc(docRef, formData);
      setUserData(formData);
      setIsEditing(false);
      alert("✅ Profile Updated Successfully!");
    } catch (error) {
      alert("Error updating profile: " + error.message);
    }
  }

  if (loading) return <div style={{padding:'2rem'}}>Loading Profile...</div>;

  return (
    <div style={{ minHeight: '100vh', background: '#f3f4f6', padding: '2rem' }}>
      <button onClick={() => navigate('/')} style={{ marginBottom: '1rem', background: 'none', border: 'none', cursor: 'pointer', color: '#4b5563', fontWeight: 'bold' }}>← Back to Dashboard</button>
      <div style={{ maxWidth: '800px', margin: '0 auto', background: 'white', borderRadius: '12px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
        <div style={{ height: '150px', background: 'linear-gradient(to right, #4f46e5, #9333ea)' }}></div>
        <div style={{ padding: '0 2rem 2rem 2rem', position: 'relative' }}>
          <div style={{ width: '100px', height: '100px', background: 'white', borderRadius: '50%', padding: '4px', position: 'absolute', top: '-50px', boxShadow: '0 2px 4px rgba(0,0,0,0.1)' }}>
             <div style={{ width: '100%', height: '100%', borderRadius: '50%', background: '#e5e7eb', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold', color: '#6b7280' }}>
               {userData.name ? userData.name[0] : 'U'}
             </div>
          </div>
          <div style={{ marginTop: '60px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <h1 style={{ margin: 0, fontSize: '1.8rem', color: '#1f2937' }}>{userData.name || currentUser?.email}</h1>
              <p style={{ margin: '0.2rem 0', color: '#6b7280' }}>{userData.role}</p>
            </div>
            <button onClick={() => isEditing ? handleSave() : setIsEditing(true)} style={{ padding: '0.5rem 1.5rem', background: isEditing ? '#16a34a' : '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>
              {isEditing ? 'Save Changes' : 'Edit Profile'}
            </button>
          </div>
          <hr style={{ margin: '2rem 0', border: 'none', borderTop: '1px solid #e5e7eb' }} />
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <label style={{ fontSize: '0.9rem', color: '#6b7280', fontWeight: 'bold' }}>Full Name</label>
              <input disabled={!isEditing} value={formData.name || ''} onChange={(e) => setFormData({...formData, name: e.target.value})} style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #e5e7eb' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              <label style={{ fontSize: '0.9rem', color: '#6b7280', fontWeight: 'bold' }}>Company / College</label>
              <input disabled={!isEditing} value={formData.company || ''} onChange={(e) => setFormData({...formData, company: e.target.value})} style={{ padding: '0.75rem', borderRadius: '6px', border: '1px solid #e5e7eb' }} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}