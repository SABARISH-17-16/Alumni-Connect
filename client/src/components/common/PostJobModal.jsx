import { useState } from 'react';
import { collection, addDoc } from 'firebase/firestore'; 
import { db } from '../../services/firebase';

export default function PostJobModal({ onClose, alumni }) {
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  async function handlePost() {
    if(!title || !company) return alert("Fill all fields");
    setLoading(true);
    try {
      await addDoc(collection(db, "jobs"), {
        title,
        company,
        description,
        postedBy: alumni.name || "Alumni",
        posterId: alumni.uid || alumni.id,
        college: alumni.collegeName, // ✅ Auto-tag with Alumni's College
        createdAt: new Date(),
        type: "Full-time"
      });
      alert("Job Posted!");
      onClose();
    } catch (e) { alert("Error posting job"); }
    setLoading(false);
  }

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
      <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', width: '400px' }}>
        <h2>Post a Job for {alumni?.collegeName}</h2>
        <input placeholder="Job Title" value={title} onChange={e=>setTitle(e.target.value)} style={inputStyle} />
        <input placeholder="Company" value={company} onChange={e=>setCompany(e.target.value)} style={inputStyle} />
        <textarea placeholder="Description" value={description} onChange={e=>setDescription(e.target.value)} rows={4} style={inputStyle} />
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <button onClick={handlePost} disabled={loading} style={{ flex: 1, padding: '10px', background: '#10b981', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>{loading ? 'Posting...' : 'Post'}</button>
          <button onClick={onClose} style={{ flex: 1, padding: '10px', background: 'gray', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}
const inputStyle = { width: '100%', padding: '10px', marginBottom: '10px', borderRadius: '6px', border: '1px solid #ccc' };