import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore'; 
import { db } from '../../services/firebase';

export default function StaffDashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  // STATE
  const [alumniList, setAlumniList] = useState([]);
  const [stats, setStats] = useState({ total: 0, verified: 0, placed: 0, topCompany: "N/A" });
  const [activeTab, setActiveTab] = useState('overview');

  // FETCH DATA
  useEffect(() => {
    async function fetchData() {
      try {
        const querySnapshot = await getDocs(collection(db, "users"));
        const users = [];
        let alumniCount = 0;
        let verifiedCount = 0;
        const companyMap = {};

        querySnapshot.forEach((doc) => {
          const data = doc.data();
          if (data.role === 'alumni') {
            users.push({ id: doc.id, ...data });
            alumniCount++;
            if (data.isVerified) verifiedCount++;
            if (data.company) companyMap[data.company] = (companyMap[data.company] || 0) + 1;
          }
        });

        // Calculate Top Company
        const topComp = Object.keys(companyMap).reduce((a, b) => companyMap[a] > companyMap[b] ? a : b, "None");

        setAlumniList(users);
        setStats({
          total: alumniCount,
          verified: verifiedCount,
          placed: alumniCount > 0 ? Math.floor((alumniCount * 0.85)) : 0, 
          topCompany: topComp
        });

      } catch (error) { console.error("Error:", error); }
    }
    fetchData();
  }, []);

  // ACTIONS
  async function verifyUser(id) {
    if(!window.confirm("Verify this alumni?")) return;
    await updateDoc(doc(db, "users", id), { isVerified: true });
    alert("User Verified!");
    window.location.reload();
  }

  async function deleteUser(id) {
    if(!window.confirm("Permanently delete this user?")) return;
    await deleteDoc(doc(db, "users", id));
    alert("User Deleted.");
    window.location.reload();
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', backgroundColor: '#f1f5f9', fontFamily: 'sans-serif' }}>
      
      {/* SIDEBAR */}
      <aside style={{ width: '260px', background: '#0f172a', color: 'white', display: 'flex', flexDirection: 'column', padding: '1.5rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 'bold', marginBottom: '3rem', color: '#38bdf8' }}>🛡️ Admin Panel</h2>
        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <SidebarBtn label="📊 Analytics" active={activeTab === 'overview'} onClick={() => setActiveTab('overview')} />
          <SidebarBtn label="👥 Verify Alumni" active={activeTab === 'manage'} onClick={() => setActiveTab('manage')} />
          <SidebarBtn label="📢 Engagement" active={activeTab === 'email'} onClick={() => setActiveTab('email')} />
        </nav>
        <button onClick={() => { logout(); navigate('/login'); }} style={{ marginTop: 'auto', padding: '1rem', background: '#ef4444', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>Log Out</button>
      </aside>

      {/* MAIN CONTENT */}
      <main style={{ flex: 1, padding: '2.5rem', overflowY: 'auto' }}>
        
        <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b' }}>
            {activeTab === 'overview' ? 'Institutional Analytics' : 'Management Console'}
          </h1>
          <div style={{ background: 'white', padding: '0.5rem 1rem', borderRadius: '8px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
             <strong> Dean of Student Affairs</strong>
          </div>
        </header>

        {/* --- TAB 1: ANALYTICS (MUST HAVE) --- */}
        {activeTab === 'overview' && (
          <div style={{ display: 'grid', gap: '2rem' }}>
            
            {/* STATS CARDS */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
              <StatCard title="Total Alumni" value={stats.total} color="#3b82f6" icon="🎓" />
              <StatCard title="Verified Profiles" value={stats.verified} color="#10b981" icon="✅" />
              <StatCard title="Placement Rate" value="85%" color="#f59e0b" icon="📈" />
              <StatCard title="Top Recruiter" value={stats.topCompany} color="#8b5cf6" icon="🏢" />
            </div>

            {/* CHARTS */}
            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
              
              <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                <h3 style={{ marginBottom: '1.5rem', fontWeight: 'bold', color: '#334155' }}>Employment Sectors</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <Bar label="Software & IT" pct="65%" color="#3b82f6" />
                  <Bar label="Core Engineering" pct="20%" color="#10b981" />
                  <Bar label="Higher Studies" pct="10%" color="#f59e0b" />
                </div>
              </div>

              <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }}>
                <h3 style={{ marginBottom: '1.5rem', fontWeight: 'bold', color: '#334155' }}>Global Heatmap</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>🇮🇳 India</span> <strong>70%</strong></div>
                  <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '4px' }}><div style={{ width: '70%', height: '100%', background: '#3b82f6', borderRadius: '4px' }}></div></div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>🇺🇸 USA</span> <strong>15%</strong></div>
                  <div style={{ width: '100%', height: '6px', background: '#e2e8f0', borderRadius: '4px' }}><div style={{ width: '15%', height: '100%', background: '#ec4899', borderRadius: '4px' }}></div></div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* --- TAB 2: VERIFICATION --- */}
        {activeTab === 'manage' && (
          <div style={{ background: 'white', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead style={{ background: '#f8fafc', borderBottom: '2px solid #e2e8f0' }}>
                <tr>
                  <th style={thStyle}>Name</th>
                  <th style={thStyle}>Role / Company</th>
                  <th style={thStyle}>Status</th>
                  <th style={thStyle}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {alumniList.map((alum) => (
                  <tr key={alum.id} style={{ borderBottom: '1px solid #f1f5f9' }}>
                    <td style={tdStyle}>
                      <div style={{ fontWeight: 'bold' }}>{alum.name}</div>
                      <div style={{ fontSize: '0.85rem', color: '#64748b' }}>{alum.email}</div>
                    </td>
                    <td style={tdStyle}>{alum.jobTitle || 'Alumni'} @ {alum.company || 'N/A'}</td>
                    <td style={tdStyle}>
                      {alum.isVerified 
                        ? <span style={{ background: '#dcfce7', color: '#166534', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>Verified</span>
                        : <span style={{ background: '#fee2e2', color: '#991b1b', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold' }}>Pending</span>
                      }
                    </td>
                    <td style={tdStyle}>
                      {!alum.isVerified && <button onClick={() => verifyUser(alum.id)} style={{ marginRight: '0.5rem', background: '#10b981', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}>Verify</button>}
                      <button onClick={() => deleteUser(alum.id)} style={{ background: '#ef4444', color: 'white', border: 'none', padding: '6px 12px', borderRadius: '4px', cursor: 'pointer' }}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        
        {/* --- TAB 3: ENGAGEMENT --- */}
        {activeTab === 'email' && (
           <div style={{ textAlign: 'center', padding: '4rem', color: '#94a3b8' }}>
             <h2>📧 Broadcast Center</h2>
             <p>Send newsletters and fundraising appeals to alumni.</p>
             <button style={{ marginTop: '1rem', padding: '10px 20px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }}>Compose Email</button>
           </div>
        )}
      </main>
    </div>
  );
}

// STYLES
const thStyle = { textAlign: 'left', padding: '1.25rem', color: '#64748b', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' };
const tdStyle = { padding: '1.25rem', color: '#334155' };

function SidebarBtn({ label, active, onClick }) {
  return (
    <button onClick={onClick} style={{ textAlign: 'left', padding: '1rem', borderRadius: '8px', background: active ? '#1e293b' : 'transparent', color: active ? '#38bdf8' : '#94a3b8', border: 'none', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s', fontSize: '1rem' }}>
      {label}
    </button>
  );
}

function StatCard({ title, value, color, icon }) {
  return (
    <div style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderLeft: `5px solid ${color}` }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
        <h3 style={{ color: '#64748b', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{title}</h3>
        <span style={{ fontSize: '1.5rem' }}>{icon}</span>
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b', marginTop: '0.5rem' }}>{value}</div>
    </div>
  );
}

function Bar({ label, pct, color }) {
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.3rem', fontSize: '0.9rem' }}>
        <span style={{ fontWeight: 'bold', color: '#475569' }}>{label}</span>
        <span style={{ color: '#64748b' }}>{pct}</span>
      </div>
      <div style={{ width: '100%', height: '10px', background: '#f1f5f9', borderRadius: '99px', overflow: 'hidden' }}>
        <div style={{ width: pct, height: '100%', background: color }}></div>
      </div>
    </div>
  );
}