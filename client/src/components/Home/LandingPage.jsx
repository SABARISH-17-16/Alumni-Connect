import { useNavigate } from 'react-router-dom';

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', color: '#1f2937', background: '#ffffff' }}>
      
      {/* --- NAVBAR --- */}
      <nav style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        padding: '1.5rem 2rem', 
        maxWidth: '1280px', 
        margin: '0 auto' 
      }}>
        <div style={{ fontSize: '1.8rem', fontWeight: '800', color: '#2563eb', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <span>🎓</span> Alumni Connect
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            onClick={() => navigate('/login')} 
            style={{ padding: '0.6rem 1.5rem', border: 'none', background: 'transparent', color: '#4b5563', fontWeight: '600', cursor: 'pointer', fontSize: '1rem' }}
          >
            Log In
          </button>
          <button 
            onClick={() => navigate('/register')} 
            style={{ padding: '0.6rem 1.5rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600', fontSize: '1rem', transition: 'transform 0.1s' }}
          >
            Join Network
          </button>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header style={{ 
        textAlign: 'center', 
        padding: '6rem 1rem', 
        background: 'radial-gradient(circle at 50% 50%, #eff6ff 0%, #ffffff 100%)' 
      }}>
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <span style={{ background: '#dbeafe', color: '#1e40af', padding: '0.5rem 1rem', borderRadius: '99px', fontSize: '0.9rem', fontWeight: 'bold', letterSpacing: '0.5px' }}>
            🚀 THE #1 ALUMNI PLATFORM
          </span>
          
          <h1 style={{ fontSize: '4rem', fontWeight: '900', margin: '1.5rem 0', lineHeight: '1.1', letterSpacing: '-1px' }}>
            Connect with your College <br/> <span style={{ color: '#2563eb' }}>Legacy & Future</span>
          </h1>
          
          <p style={{ fontSize: '1.25rem', color: '#6b7280', marginBottom: '2.5rem', lineHeight: '1.6', maxWidth: '700px', margin: '0 auto 2.5rem auto' }}>
            Bridge the gap between graduation and employment. Get referrals, mentorship, and career guidance from people who walked the same halls.
          </p>
          
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
            <button 
              onClick={() => navigate('/register')} 
              style={{ padding: '1rem 2.5rem', background: '#2563eb', color: 'white', border: 'none', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 10px 15px -3px rgba(37, 99, 235, 0.3)' }}
            >
              Get Started for Free
            </button>
            <button 
              onClick={() => navigate('/login')} 
              style={{ padding: '1rem 2.5rem', background: 'white', color: '#374151', border: '1px solid #d1d5db', borderRadius: '8px', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer' }}
            >
              I'm an Alumni
            </button>
          </div>
        </div>
      </header>

      {/* --- STATS SECTION --- */}
      <section style={{ background: '#1e293b', color: 'white', padding: '4rem 1rem' }}>
        <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem', textAlign: 'center' }}>
          <div>
            <div style={{ fontSize: '3rem', fontWeight: '800', color: '#60a5fa' }}>5k+</div>
            <p style={{ fontSize: '1.1rem', color: '#94a3b8' }}>Active Alumni</p>
          </div>
          <div>
            <div style={{ fontSize: '3rem', fontWeight: '800', color: '#34d399' }}>1.2k</div>
            <p style={{ fontSize: '1.1rem', color: '#94a3b8' }}>Jobs Posted</p>
          </div>
          <div>
            <div style={{ fontSize: '3rem', fontWeight: '800', color: '#f472b6' }}>500+</div>
            <p style={{ fontSize: '1.1rem', color: '#94a3b8' }}>Mentorships</p>
          </div>
        </div>
      </section>

      {/* --- FEATURES GRID --- */}
      <section style={{ padding: '6rem 1rem', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', marginBottom: '1rem' }}>Why Join Alumni Connect?</h2>
          <p style={{ fontSize: '1.2rem', color: '#6b7280' }}>Everything you need to accelerate your career or give back to your college.</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          <FeatureCard 
            icon="🤝" 
            title="1-on-1 Mentorship" 
            desc="Connect with seniors working at top companies like Google, Amazon, and Microsoft for guidance." 
          />
          <FeatureCard 
            icon="💼" 
            title="Verified Job Referrals" 
            desc="Skip the resume black hole. Get verified job opportunities and referrals directly from alumni." 
          />
          <FeatureCard 
            icon="📅" 
            title="Exclusive Events" 
            desc="Never miss a college reunion, tech talk, or networking meetup. RSVP in one click." 
          />
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer style={{ background: '#f9fafb', padding: '3rem 1rem', textAlign: 'center', borderTop: '1px solid #e5e7eb' }}>
        <div style={{ fontSize: '1.5rem', fontWeight: '800', color: '#1f2937', marginBottom: '1rem' }}>🎓 Alumni Connect</div>
        <p style={{ color: '#6b7280' }}>© 2026 Alumni Connect Platform. Built for the Hackathon.</p>
      </footer>

    </div>
  );
}

// Helper Card Component
function FeatureCard({ icon, title, desc }) {
  return (
    <div style={{ padding: '2.5rem', borderRadius: '16px', border: '1px solid #f3f4f6', background: 'white', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)', transition: 'transform 0.2s', textAlign: 'left' }}>
      <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{icon}</div>
      <h3 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.8rem', color: '#1f2937' }}>{title}</h3>
      <p style={{ color: '#6b7280', lineHeight: '1.6', fontSize: '1rem' }}>{desc}</p>
    </div>
  );
}