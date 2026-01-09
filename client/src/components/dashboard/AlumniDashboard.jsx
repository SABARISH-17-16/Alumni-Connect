import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { doc, getDoc } from 'firebase/firestore'; 
import { db } from '../../services/firebase';

// Sub-components
import PostJobModal from '../common/PostJobModal';
import EventCard from './EventCard'; 
import ProfileDropdown from '../common/ProfileDropdown'; 
import ChatModal from '../common/ChatModal'; 

export default function AlumniDashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  
  // STATE
  const [userProfile, setUserProfile] = useState(null);
  const [activeTab, setActiveTab] = useState('leaderboard'); // Default to Leaderboard
  const [isJobModalOpen, setIsJobModalOpen] = useState(false);
  const [chatTarget, setChatTarget] = useState(null);

  // FETCH PROFILE
  useEffect(() => {
    async function fetchUserData() {
      if (currentUser) {
        const docRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) setUserProfile(docSnap.data());
      }
    }
    fetchUserData();
  }, [currentUser]);

  // --- MOCK DATA ---
  const leaderboardData = [
    { id: 1, name: "You", role: "Alumni", score: 1250, badge: "🥇 Gold Mentor", college: "SNS College" },
    { id: 2, name: "Karthik Raja", role: "Founder @ TechFlow", score: 980, badge: "🥈 Silver Mentor", college: "PSG Tech" },
    { id: 3, name: "Sarah Jenkins", role: "Product Manager @ Uber", score: 850, badge: "🥉 Bronze Mentor", college: "Anna Univ" },
  ];

  const startupData = [
    { id: 1, name: "TechFlow Solutions", founder: "Karthik Raja (Batch 2018)", industry: "SaaS / AI", description: "We build AI chatbots for customer support automation.", hiring: true, deal: "20% Discount for Alumni" },
    { id: 2, name: "GreenEarth Org", founder: "Sneha M (Batch 2020)", industry: "Non-Profit", description: "Sustainable packaging solutions.", hiring: true, deal: "Looking for Interns" },
  ];

  const events = [
    { id: 1, title: "Class of 2020 Virtual Reunion", date: "March 15, 2026", location: "Online (Zoom)", description: "Catch up with batchmates!", host: "Alumni Association", attendees: 45 },
    { id: 2, title: "Tech Talk: Scaling Systems", date: "March 20, 2026", location: "Auditorium A", description: "Exclusive session by Priya Sharma.", host: "Priya Sharma", attendees: 120 },
  ];

  const myPostedJobs = [
    { id: 1, title: "Frontend Intern", company: "Your Company", applicants: 12 },
    { id: 2, title: "Junior React Dev", company: "Your Company", applicants: 5 }
  ];

  async function handleLogout() {
    await logout();
    navigate('/login');
  }

  function handleReply(studentName, dept) {
    setChatTarget({ name: studentName, company: dept, id: 'student-demo' });
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f3f4f6', display: 'flex', flexDirection: 'column' }}>
      
      {/* NAVBAR */}
      <nav style={{ backgroundColor: '#1e293b', padding: '0.75rem 2rem', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>Alumni Portal 💼</h1>
          {userProfile?.collegeName && (
            <span style={{ background: '#334155', padding: '0.2rem 0.8rem', borderRadius: '99px', fontSize: '0.8rem', border: '1px solid #475569', color: '#cbd5e1' }}>
              🏛️ {userProfile.collegeName}
            </span>
          )}
        </div>
        <ProfileDropdown user={currentUser} role="alumni" onLogout={handleLogout} />
      </nav>

      {/* MAIN CONTENT */}
      <main style={{ maxWidth: '1200px', margin: '2rem auto', width: '100%', padding: '0 1rem' }}>
        
        {/* TABS */}
        <div style={{ display: 'flex', gap: '0.5rem', background: 'white', padding: '0.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', marginBottom: '2rem', overflowX: 'auto' }}>
          <TabButton label="🏆 Leaderboard" active={activeTab === 'leaderboard'} onClick={() => setActiveTab('leaderboard')} color="#ca8a04" />
          <TabButton label="📬 Inbox" active={activeTab === 'inbox'} onClick={() => setActiveTab('inbox')} color="#2563eb" />
          <TabButton label="🚀 Startups" active={activeTab === 'startups'} onClick={() => setActiveTab('startups')} color="#db2777" />
          <TabButton label="💼 My Jobs" active={activeTab === 'jobs'} onClick={() => setActiveTab('jobs')} color="#10b981" />
          <TabButton label="📅 Events" active={activeTab === 'events'} onClick={() => setActiveTab('events')} color="#f59e0b" />
        </div>

        {/* --- LEADERBOARD TAB --- */}
        {activeTab === 'leaderboard' && (
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
             <div style={{ flex: 2, minWidth: '300px', background: 'white', padding: '2rem', borderRadius: '12px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#854d0e', marginBottom: '1.5rem' }}>🏆 Your Ranking</h2>
                {leaderboardData.map((person, index) => (
                  <div key={person.id} style={{ display: 'flex', alignItems: 'center', padding: '1rem', borderBottom: '1px solid #f1f5f9', background: index === 0 ? '#fefce8' : 'white' }}>
                    <div style={{ fontSize: '1.5rem', width: '40px' }}>{index + 1}</div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ fontWeight: 'bold' }}>{person.name}</h3>
                      <p style={{ fontSize: '0.9rem', color: '#64748b' }}>{person.role}</p>
                    </div>
                    <div style={{ fontWeight: 'bold', color: '#2563eb' }}>{person.score} pts</div>
                  </div>
                ))}
             </div>
             <div style={{ flex: 1, minWidth: '250px', background: '#fffbeb', padding: '2rem', borderRadius: '12px', border: '1px solid #fcd34d', height: 'fit-content' }}>
                <h3 style={{ color: '#92400e', fontWeight: 'bold' }}>💡 Earn Points</h3>
                <ul style={{ marginTop: '1rem', paddingLeft: '1.2rem', color: '#b45309', lineHeight: '1.8' }}>
                  <li>Accept Mentorship Request (+10)</li>
                  <li>Post a Job (+50)</li>
                  <li>Host a Webinar (+100)</li>
                </ul>
             </div>
          </div>
        )}

        {/* --- INBOX TAB --- */}
        {activeTab === 'inbox' && (
          <div style={{ backgroundColor: 'white', padding: '2rem', borderRadius: '12px' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>Pending Requests</h2>
            <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h4 style={{ fontWeight: 'bold', color: '#334155' }}>Rahul K. (CSE)</h4>
                <p style={{ fontSize: '0.9rem', color: '#64748b' }}>"Sir, can you review my resume?"</p>
              </div>
              <button onClick={() => handleReply("Rahul K.", "CSE")} style={{ padding: '0.5rem 1rem', background: '#dbeafe', color: '#1e40af', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Reply</button>
            </div>
          </div>
        )}

        {/* --- STARTUPS TAB --- */}
        {activeTab === 'startups' && (
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
             {startupData.map(startup => (
               <div key={startup.id} style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e5e7eb' }}>
                 <h3 style={{ fontWeight: 'bold' }}>{startup.name}</h3>
                 <p style={{ color: '#64748b', margin: '0.5rem 0' }}>{startup.description}</p>
                 <div style={{ background: '#ecfdf5', color: '#047857', padding: '5px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: 'bold', display: 'inline-block' }}>HIRING</div>
               </div>
             ))}
           </div>
        )}

        {/* --- JOBS TAB --- */}
        {activeTab === 'jobs' && (
           <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h2>Your Job Posts</h2>
                <button onClick={() => setIsJobModalOpen(true)} style={{ background: '#2563eb', color: 'white', padding: '0.5rem 1rem', borderRadius: '6px', border: 'none', cursor: 'pointer' }}>+ Post Job</button>
              </div>
              {myPostedJobs.map(job => (
                <div key={job.id} style={{ background: 'white', padding: '1rem', marginBottom: '1rem', borderRadius: '8px', borderLeft: '4px solid #10b981' }}>
                  <h4>{job.title}</h4>
                  <p style={{ color: '#64748b' }}>{job.applicants} Applicants</p>
                </div>
              ))}
           </div>
        )}

        {/* --- EVENTS TAB --- */}
        {activeTab === 'events' && (
           <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             {events.map(event => <EventCard key={event.id} event={event} />)}
           </div>
        )}

      </main>

      {/* MODALS */}
      {isJobModalOpen && <PostJobModal alumni={{ name: "You", company: "Your Company", id: currentUser?.uid }} onClose={() => setIsJobModalOpen(false)} />}
      {chatTarget && <ChatModal alumni={chatTarget} onClose={() => setChatTarget(null)} />}
    </div>
  );
}

function TabButton({ label, active, onClick, color }) {
  return (
    <button onClick={onClick} style={{ flex: '0 0 auto', padding: '0.75rem 1.2rem', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold', background: active ? color : 'transparent', color: active ? 'white' : '#64748b', transition: 'all 0.2s', borderBottom: active ? `4px solid ${color}` : 'none', whiteSpace: 'nowrap' }}>
      {label}
    </button>
  );
}