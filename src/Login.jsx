import React, { useState } from 'react';

const Login = ({ onLogin }) => {
  const [step, setStep] = useState(1); // 1: Credentials, 2: Workspace Selection
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleAuth = (e) => {
    e.preventDefault();
    
    // Step 1: Validate Credentials
    if (username === 'admin1234' && password === '123456') {
      onLogin('admin'); // Admins bypass role selection for governance
    } else {
      setStep(2); // Regular users proceed to choose their intent
    }
  };

  // Step 2: Workspace Selection (Hiring vs. Professional)
  if (step === 2) {
    return (
      <div className="premium-login-wrapper">
        <div className="premium-card fade-in">
          <div className="premium-logo">P</div>
          <h1 className="premium-title">Welcome, {username}</h1>
          <p className="premium-subtitle">How would you like to use ProConnect today?</p>
          
          <div className="role-selection-grid" style={{marginTop: '30px'}}>
            <button className="role-btn" onClick={() => onLogin('user')}>
              <span className="role-label">I am Hiring (User)</span>
              <span className="role-desc">Search for experts and hire services.</span>
            </button>
            <button className="role-btn" onClick={() => onLogin('pro')}>
              <span className="role-label">I am a Professional</span>
              <span className="role-desc">List your skills and manage your offerings.</span>
            </button>
          </div>
          
          <button 
            onClick={() => setStep(1)} 
            style={{background: 'none', border: 'none', marginTop: '20px', cursor: 'pointer', opacity: 0.5, textDecoration: 'underline'}}
          >← Use different account</button>
        </div>
      </div>
    );
  }

  // Step 1: Standard Login Form
  return (
    <div className="premium-login-wrapper">
      <div className="premium-card fade-in">
        <div className="premium-logo">P</div>
        <h1 className="premium-title">ProConnect</h1>
        <p className="premium-subtitle">Sign in to your professional gateway.</p>
        
        <form onSubmit={handleAuth} style={{marginTop: '30px'}}>
          <input 
            type="text" 
            placeholder="Username" 
            className="role-btn" 
            style={{cursor: 'text', background: 'white', marginBottom: '15px'}}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input 
            type="password" 
            placeholder="Password" 
            className="role-btn" 
            style={{cursor: 'text', background: 'white', marginBottom: '25px'}}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" className="role-btn" style={{background: 'black', color: 'white', textAlign: 'center'}}>
            <span className="role-label" style={{color: 'white', margin: '0 auto'}}>Sign In</span>
          </button>
        </form>
        
        <p style={{fontSize: '0.6rem', marginTop: '20px', opacity: 0.4}}>
          Admin Access: admin1234 | Professional testing: {username || 'srujan'}
        </p>
      </div>
    </div>
  );
};

export default Login;