import { useState, useEffect } from 'react';
import './App.css';
import Login from './Login';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState(null); 
  const [view, setView] = useState('marketplace'); 
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPro, setSelectedPro] = useState(null);

  // PS18: Central Data Store for Professional Services
  const [content, setContent] = useState(() => {
    const saved = localStorage.getItem('proconnect_ps18_data');
    return saved ? JSON.parse(saved) : [
      { id: 1, title: 'AI & Data Science Expert', provider: 'Srujan Reddy', rate: '₹2500/hr', desc: 'Custom ML models and data strategy.' },
      { id: 2, title: 'Full Stack Developer', provider: 'Tech Solutions', rate: '₹1800/hr', desc: 'Scalable web systems and API architecture.' }
    ];
  });

  // Web Storage API: Persist data locally
  useEffect(() => {
    localStorage.setItem('proconnect_ps18_data', JSON.stringify(content));
  }, [content]);

  const handleLogin = (role) => {
    setUserRole(role);
    setIsLoggedIn(true);
    // Automatic redirection based on selected intent
    if (role === 'admin') setView('admin');
    else if (role === 'pro') setView('dashboard');
    else setView('marketplace');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setSelectedPro(null);
  };

  if (!isLoggedIn) return <Login onLogin={handleLogin} />;

  return (
    <div className="premium-container fade-in">
      {/* NAVIGATION BAR */}
      <nav className="premium-nav">
        <div className="nav-brand" onClick={() => {setView('marketplace'); setSelectedPro(null);}}>
          PRO<span>CONNECT</span>
        </div>
        <div className="nav-links-container">
          {userRole === 'user' && <button className="nav-link" onClick={() => {setView('marketplace'); setSelectedPro(null);}}>Marketplace</button>}
          {userRole === 'pro' && <button className="nav-link" onClick={() => setView('dashboard')}>My Dashboard</button>}
          {userRole === 'admin' && <button className="nav-link" onClick={() => setView('admin')}>Admin Panel</button>}
          <button className="premium-btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      </nav>

      <main className="premium-main">
        
        {/* VIEW: USER MARKETPLACE */}
        {view === 'marketplace' && !selectedPro && (
          <div className="fade-in" style={{width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <header className="premium-hero">
              <h2 className="hero-title">Premier Expert Network</h2>
              <p>Search and engage with top-tier professional talent.</p>
              <div className="search-bar-container" style={{marginTop: '30px', width: '100%', display: 'flex', justifyContent: 'center'}}>
                <input 
                  type="text" 
                  placeholder="Search skills or services..." 
                  className="role-btn" 
                  style={{cursor: 'text', width: '100%', maxWidth: '600px', background: 'white'}}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </header>

            <div className="premium-grid">
              {content.filter(item => item.title.toLowerCase().includes(searchQuery.toLowerCase())).map(item => (
                <div key={item.id} className="premium-item-card" onClick={() => setSelectedPro(item)}>
                  <div className="category-tag">Verified</div>
                  <h3 className="item-title">{item.title}</h3>
                  <p>Provider: {item.provider}</p>
                  <div style={{marginTop: '15px', fontWeight: '800'}}>{item.rate}</div>
                  <button className="role-btn" style={{marginTop: '20px', background: 'black', color: 'white', textAlign: 'center'}}>
                    <span className="role-label" style={{color: 'white', margin: '0 auto'}}>View Profile</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: PROFESSIONAL DASHBOARD (WITH PROVIDER INPUT) */}
        {view === 'dashboard' && (
          <div className="fade-in">
            <header className="premium-hero">
              <h2 className="hero-title">Service Management</h2>
              <p>List your professional services for the marketplace.</p>
            </header>
            <div className="premium-grid">
              <div className="premium-item-card" style={{ background: '#f9f9f9' }}>
                <h3 className="role-label">List a New Service</h3>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const newEntry = { 
                    id: Date.now(), 
                    title: e.target.title.value, 
                    provider: e.target.providerName.value, // Captured from new input field
                    rate: `₹${e.target.rate.value}/hr`,
                    desc: e.target.desc.value
                  };
                  setContent([newEntry, ...content]);
                  e.target.reset();
                  alert("Listing published successfully!");
                }}>
                  <input name="providerName" type="text" placeholder="Your Full Name or Company Name" required 
                    className="role-btn" style={{ background: 'white', marginBottom: '10px', cursor: 'text' }} />
                  
                  <input name="title" type="text" placeholder="Service Title (e.g. AI Consultant)" required 
                    className="role-btn" style={{ background: 'white', marginBottom: '10px', cursor: 'text' }} />
                  
                  <input name="rate" type="number" placeholder="Hourly Rate (₹)" required 
                    className="role-btn" style={{ background: 'white', marginBottom: '10px', cursor: 'text' }} />
                  
                  <textarea name="desc" placeholder="Brief Service Description" className="role-btn" 
                    style={{ background: 'white', marginBottom: '10px', height: '80px', cursor: 'text' }} />
                  
                  <button type="submit" className="role-btn" style={{ background: 'black', color: 'white' }}>
                    <span className="role-label" style={{ color: 'white' }}>Publish to Marketplace</span>
                  </button>
                </form>
              </div>
              <div className="premium-item-card">
                <h3 className="role-label">Active Presence</h3>
                <h1 style={{ fontSize: '4rem', margin: '20px 0' }}>{content.length}</h1>
                <p className="role-desc">Total listings active on platform.</p>
              </div>
            </div>
          </div>
        )}

        {/* VIEW: ADMIN GOVERNANCE */}
        {view === 'admin' && (
          <div className="fade-in">
            <header className="premium-hero">
              <h2 className="hero-title">System Governance</h2>
              <p>Moderate active listings to maintain quality.</p>
            </header>
            <div className="premium-grid">
              {content.map(item => (
                <div key={item.id} className="premium-item-card" style={{borderLeft: '4px solid black'}}>
                  <h3 className="item-title">{item.title}</h3>
                  <p>By: {item.provider}</p>
                  <button className="role-btn" style={{marginTop: '20px', background: 'black', color: 'white'}} 
                    onClick={() => setContent(content.filter(i => i.id !== item.id))}>
                    <span className="role-label" style={{color: 'white'}}>Remove Service</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* VIEW: PROFILE & FEEDBACK */}
        {selectedPro && (
          <div className="detail-view fade-in">
            <button className="nav-link" onClick={() => setSelectedPro(null)}>← Back to Results</button>
            <div className="premium-card" style={{marginTop: '30px', maxWidth: '700px', border: '1px solid black', margin: '30px auto', width: '90%'}}>
              <h2 className="hero-title" style={{fontSize: '2rem', textAlign: 'left'}}>{selectedPro.title}</h2>
              <p>Expertise by <strong>{selectedPro.provider}</strong>.</p>
              <p style={{marginTop: '15px', opacity: 0.7}}>{selectedPro.desc}</p>
              <h3 style={{margin: '25px 0'}}>{selectedPro.rate}</h3>
              <button className="role-btn" style={{background: 'black', color: 'white'}} onClick={() => alert("Hiring initiated!")}>
                <span className="role-label" style={{color: 'white'}}>Confirm Selection</span>
              </button>

              <div style={{marginTop: '40px', paddingTop: '30px', borderTop: '1px solid #eee', textAlign: 'left'}}>
                <h3 className="role-label">Platform Feedback</h3>
                <textarea placeholder="How was your experience?" className="role-btn" style={{width: '100%', height: '100px', cursor: 'text', marginTop: '10px', background: '#f9f9f9'}}></textarea>
                <button className="role-btn" style={{marginTop: '10px'}} onClick={() => alert("Feedback logged!")}>Submit Review</button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;