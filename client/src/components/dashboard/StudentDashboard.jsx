import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { collection, query, where, getDocs, doc, getDoc } from 'firebase/firestore'; 
import { db } from '../../services/firebase';

// UI Components
import AlumniCard from '../search/AlumniCard';
import ChatModal from '../common/ChatModal'; 
import ConnectModal from '../common/ConnectModal'; 
import AiAssistant from '../common/AiAssistant'; 
import EventCard from './EventCard'; 
import ProfileDropdown from '../common/ProfileDropdown';

export default function StudentDashboard() {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  
  // STATE: User Data
  const [studentProfile, setStudentProfile] = useState(null);

  // STATE: Dashboard Content
  const [activeTab, setActiveTab] = useState('leaderboard'); 
  const [searchTerm, setSearchTerm] = useState("");
  
  // STATE: Real Data from Firestore
  const [campusAlumni, setCampusAlumni] = useState([]); 
  const [jobs, setJobs] = useState([]);
  const [startups, setStartups] = useState([]);
  const [campusEvents, setCampusEvents] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]); 
  
  // Modals & Status
  const [connectionStatuses, setConnectionStatuses] = useState({});
  const [selectedAlumni, setSelectedAlumni] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isConnectOpen, setIsConnectOpen] = useState(false);
  const [isAiOpen, setIsAiOpen] = useState(false);

  // --- MOCK DATA (Leaderboard remains mock for UI demo) ---
  const leaderboardData = [
    { id: 1, name: "Priya Sharma", role: "SDE-II @ Google", score: 1250, badge: "🥇 Gold Mentor", college: "SNS College" },
    { id: 2, name: "Rahul Verma", role: "Data Scientist @ Amazon", score: 720, badge: "Top Contributor", college: "SNS College" },
  ];

  async function handleLogout() { await logout(); navigate('/login'); }

  // 1. FETCH STUDENT PROFILE
  useEffect(() => {
    async function fetchProfile() {
      if (currentUser) {
        const docRef = doc(db, "users", currentUser.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setStudentProfile(docSnap.data());
        }
      }
    }
    fetchProfile();
  }, [currentUser]);

  // 2. FETCH CAMPUS DATA (Strictly Siloed)
  useEffect(() => {
    async function fetchCampusData() {
      if (!studentProfile?.collegeName) return;
      
      const myCollege = studentProfile.collegeName;

      try {
        // A. Fetch Alumni (20 seeded users)
        const alumniQ = query(
          collection(db, "users"), 
          where("role", "==", "alumni"), 
          where("collegeName", "==", myCollege)
        );
        const alumniSnap = await getDocs(alumniQ);
        const alumniList = alumniSnap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setCampusAlumni(alumniList);
        setFilteredResults(alumniList);

        // B. Fetch Startups (2 seeded startups)
        const startupQ = query(
          collection(db, "startups"), 
          where("collegeName", "==", myCollege)
        );
        const startupSnap = await getDocs(startupQ);
        setStartups(startupSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

        // C. Fetch Jobs (3 seeded jobs)
        const jobQ = query(
          collection(db, "jobs"), 
          where("collegeName", "==", myCollege)
        );
        const jobSnap = await getDocs(jobQ);
        setJobs(jobSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

        // D. Fetch Events (Filtered by CollegeName)
        const eventQ = query(
          collection(db, "events"), 
          where("collegeName", "==", myCollege)
        );
        const eventSnap = await getDocs(eventQ);
        setCampusEvents(eventSnap.docs.map(doc => ({ id: doc.id, ...doc.data() })));

      } catch (error) {
        console.error("Error fetching campus data:", error);
      }
    }

    if (studentProfile) { fetchCampusData(); }
  }, [studentProfile]);

  // 3. SEARCH LOGIC
  useEffect(() => {
    if (activeTab === 'campus') {
      const lowerTerm = searchTerm.toLowerCase();
      const results = campusAlumni.filter(person => 
        (person.company && person.company.toLowerCase().includes(lowerTerm)) ||
        (person.name && person.name.toLowerCase().includes(lowerTerm)) ||
        (person.jobTitle && person.jobTitle.toLowerCase().includes(lowerTerm))
      );
      setFilteredResults(results);
    }
  }, [searchTerm, campusAlumni, activeTab]);

  // Actions
  function handleCardAction(alumni) {
    const status = connectionStatuses[alumni.id];
    if (status === 'connected') { setSelectedAlumni(alumni); setIsChatOpen(true); } 
    else if (status !== 'pending') { setSelectedAlumni(alumni); setIsConnectOpen(true); }
  }

  function sendConnectionRequest(note) {
    setIsConnectOpen(false); 
    setConnectionStatuses(prev => ({ ...prev, [selectedAlumni.id]: 'pending' }));
    alert(`Request Sent to ${selectedAlumni.name}!`);
    setTimeout(() => {
      alert(`🎉 ${selectedAlumni.name} accepted your request!`);
      setConnectionStatuses(prev => ({ ...prev, [selectedAlumni.id]: 'connected' }));
    }, 2000); 
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#f8fafc' }}>
      
      {/* NAVBAR */}
      <nav style={{ background: 'white', padding: '0.75rem 2rem', boxShadow: '0 2px 4px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <h1 style={{ color: '#2563eb', fontSize: '1.5rem', fontWeight: 'bold' }}>Alumni Connect 🎓</h1>
          {studentProfile?.collegeName && (
             <span style={{ background: '#ecfdf5', color: '#047857', padding: '0.2rem 0.8rem', borderRadius: '99px', fontSize: '0.8rem', fontWeight: 'bold', border: '1px solid #10b981' }}>
               🏛️ {studentProfile.collegeName}
             </span>
          )}
        </div>
        <div style={{background: '#2563eb', borderRadius: '8px', padding: '0 5px'}}>
           <ProfileDropdown user={currentUser} role="student" onLogout={handleLogout} />
        </div>
      </nav>

      <main style={{ maxWidth: '1000px', margin: '2rem auto', width: '100%', padding: '0 1rem' }}>
        
        {/* TABS */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', background: 'white', padding: '0.5rem', borderRadius: '8px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', overflowX: 'auto' }}>
          <TabButton label="🏆 Leaderboard" active={activeTab === 'leaderboard'} onClick={() => setActiveTab('leaderboard')} color="#ca8a04" />
          <TabButton label={`🚀 Startups (${startups.length})`} active={activeTab === 'startups'} onClick={() => setActiveTab('startups')} color="#db2777" />
          <TabButton label={`🏛️ My Alumni (${campusAlumni.length})`} active={activeTab === 'campus'} onClick={() => setActiveTab('campus')} color="#7c3aed" />
          <TabButton label={`💼 Jobs (${jobs.length})`} active={activeTab === 'jobs'} onClick={() => setActiveTab('jobs')} color="#10b981" />
          <TabButton label="📅 Campus Events" active={activeTab === 'events'} onClick={() => setActiveTab('events')} color="#f59e0b" />
        </div>

        {/* --- TAB: LEADERBOARD --- */}
        {activeTab === 'leaderboard' && (
          <div>
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
              <div style={{ flex: 2, minWidth: '300px' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#854d0e', marginBottom: '1rem' }}>🏆 Top Mentors of {studentProfile?.collegeName || 'Your College'}</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {leaderboardData.map((person, index) => (
                    <div key={person.id} style={{ display: 'flex', alignItems: 'center', background: 'white', padding: '1rem', borderRadius: '12px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', borderLeft: index === 0 ? '5px solid #eab308' : '5px solid #cbd5e1' }}>
                      <div style={{ fontSize: '2rem', marginRight: '1rem' }}>{index === 0 ? '🥇' : index === 1 ? '🥈' : '🎖️'}</div>
                      <div style={{ flex: 1 }}>
                        <h3 style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>{person.name}</h3>
                        <p style={{ color: '#64748b', fontSize: '0.9rem' }}>{person.role}</p>
                      </div>
                      <div style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#2563eb' }}>{person.score} pts</div>
                        <span style={{ fontSize: '0.8rem', color: '#64748b' }}>{person.college}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ flex: 1, minWidth: '250px', background: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e5e7eb', height: 'fit-content' }}>
                <h3 style={{ fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem' }}>💰 Scholarship Fund</h3>
                <p style={{ fontSize: '0.9rem', color: '#6b7280', marginBottom: '1rem' }}>Raised for {studentProfile?.collegeName || 'College Fund'}</p>
                <div style={{ width: '100%', height: '10px', background: '#e5e7eb', borderRadius: '99px', overflow: 'hidden', marginBottom: '0.5rem' }}>
                  <div style={{ width: '75%', height: '100%', background: '#10b981' }}></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 'bold' }}>
                  <span>₹7.5L</span>
                  <span style={{ color: '#6b7280' }}>75%</span>
                </div>
                <button style={{ width: '100%', marginTop: '1.5rem', padding: '0.75rem', background: '#10b981', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: 'bold' }}>Donate Now</button>
              </div>
            </div>
          </div>
        )}

        {/* --- TAB: STARTUPS (REAL DATA) --- */}
        {activeTab === 'startups' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {startups.length === 0 ? (
               <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                  <p>No startups found for {studentProfile?.collegeName || "your college"}.</p>
               </div>
            ) : (
               startups.map(startup => (
                <div key={startup.id} style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', border: '1px solid #e5e7eb' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#1f2937' }}>{startup.name}</h3>
                  <p style={{ color: '#6b7280', marginBottom: '1rem' }}>Founder: {startup.founder}</p>
                  <p style={{ color: '#4b5563', marginBottom: '1rem' }}>{startup.description}</p>
                  <div style={{ background: '#fff1f2', padding: '0.75rem', borderRadius: '6px', border: '1px dashed #f43f5e', color: '#be123c', fontSize: '0.9rem', fontWeight: 'bold' }}>
                     🎁 {startup.deal}
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* --- TAB: MY ALUMNI (REAL DATA) --- */}
        {activeTab === 'campus' && (
          <div>
            <div style={{ background: 'linear-gradient(to right, #7c3aed, #6d28d9)', padding: '2rem', borderRadius: '12px', color: 'white', marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Your College Network 🏛️</h2>
              <p style={{ opacity: 0.9 }}>Verified alumni from {studentProfile?.collegeName}.</p>
            </div>
            <input type="text" placeholder="Search by name or company..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} style={{ width: '100%', padding: '1rem', border: '2px solid #e2e8f0', borderRadius: '8px', marginBottom: '1.5rem' }} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {filteredResults.length === 0 ? (
                 <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                   <p>No alumni found for this college yet.</p>
                 </div>
              ) : (
                filteredResults.map(alumni => (
                   <AlumniCard key={alumni.id} alumni={alumni} status={connectionStatuses[alumni.id] || 'none'} onAction={handleCardAction} />
                ))
              )}
            </div>
          </div>
        )}

        {/* --- TAB: JOBS (REAL DATA) --- */}
        {activeTab === 'jobs' && (
          <div>
            <h2 style={{marginBottom: '1rem', color: '#1f2937'}}>Opportunities from your Seniors</h2>
            {jobs.length === 0 ? (
               <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                  <p>No jobs found for {studentProfile?.collegeName}.</p>
               </div>
            ) : (
               jobs.map((job) => (
                <div key={job.id} style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', borderLeft: '5px solid #10b981', marginBottom: '1rem' }}>
                  <h3 style={{ margin: 0 }}>{job.title}</h3>
                  <p style={{ color: '#10b981', fontWeight: 'bold' }}>{job.company}</p>
                  <p style={{ fontSize: '0.9rem', color: '#64748b' }}>Posted by: {job.postedBy}</p>
                  <p style={{ fontSize: '0.9rem' }}>{job.description}</p>
                  <button style={{ marginTop: '0.5rem', padding: '0.5rem 1rem', background: '#1f2937', color: 'white', border: 'none', borderRadius: '4px' }}>Apply</button>
                </div>
               ))
            )}
          </div>
        )}

        {/* --- TAB: EVENTS (REAL DATA) --- */}
        {activeTab === 'events' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
            {campusEvents.length === 0 ? (
               <div style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>
                  <p>No events found for {studentProfile?.collegeName}.</p>
               </div>
            ) : (
               campusEvents.map(event => <EventCard key={event.id} event={event} />)
            )}
          </div>
        )}

      </main>

      {/* AI & Modals */}
      <button onClick={() => setIsAiOpen(true)} style={{ position: 'fixed', bottom: '2rem', right: '2rem', background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)', color: 'white', border: 'none', borderRadius: '50px', padding: '1rem 1.5rem', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.3)', cursor: 'pointer', zIndex: 1000 }}><span>🤖</span> Ask AI Coach</button>
      {isConnectOpen && selectedAlumni && <ConnectModal alumni={selectedAlumni} onClose={() => setIsConnectOpen(false)} onSend={sendConnectionRequest} />}
      {isChatOpen && selectedAlumni && <ChatModal alumni={selectedAlumni} onClose={() => setIsChatOpen(false)} />}
      {isAiOpen && <AiAssistant onClose={() => setIsAiOpen(false)} />}
    </div>
  );
}

function TabButton({ label, active, onClick, color }) {
  return (
    <button 
      onClick={onClick}
      style={{ flex: '0 0 auto', padding: '0.75rem 1.2rem', borderRadius: '6px', border: 'none', cursor: 'pointer', fontWeight: 'bold', background: active ? color : 'transparent', color: active ? 'white' : '#64748b', transition: 'all 0.2s', borderBottom: active ? `4px solid ${color}` : 'none', whiteSpace: 'nowrap' }}
    >
      {label}
    </button>
  );
}