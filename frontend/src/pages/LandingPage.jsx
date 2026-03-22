import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [userType, setUserType] = useState('candidate');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    setTimeout(() => {
      if (email === 'hire-me@anshumat.org' && password === 'HireMe@2025!') {
        localStorage.setItem('user', JSON.stringify({ email, userType, id: 'demo-user' }));
        if (userType === 'candidate') {
          navigate('/onboarding');
        } else {
          navigate('/recruiter');
        }
      } else {
        setError('Invalid credentials. Use: hire-me@anshumat.org / HireMe@2025!');
      }
      setLoading(false);
    }, 800);
  };

  return (
    <div style={styles.container}>
      <div style={styles.backgroundDecor}>
        <div style={styles.blob1}></div>
        <div style={styles.blob2}></div>
        <div style={styles.blob3}></div>
      </div>
      
      <div style={styles.content}>
        <div style={styles.leftSection}>
          <div style={styles.badge}>✨ AI-Powered Recruitment</div>
          <h1 style={styles.mainTitle}>
            Smart Hiring,
            <br />
            <span style={styles.gradientText}>No Resumes Needed</span>
          </h1>
          <p style={styles.description}>
            Build your professional profile with AI assistance. Get matched with the right opportunities based on your skills and experience.
          </p>
          <div style={styles.features}>
            <div style={styles.feature}>
              <span style={styles.featureIcon}>🤖</span>
              <span>AI-Assisted Profile</span>
            </div>
            <div style={styles.feature}>
              <span style={styles.featureIcon}>⚡</span>
              <span>Smart Skill Suggestions</span>
            </div>
            <div style={styles.feature}>
              <span style={styles.featureIcon}>📊</span>
              <span>Real-time Matching</span>
            </div>
          </div>
        </div>

        <div style={styles.rightSection}>
          <div style={styles.card}>
            <div style={styles.cardHeader}>
              <h2 style={styles.cardTitle}>Welcome Back</h2>
              <p style={styles.cardSubtitle}>Sign in to continue</p>
            </div>

            <div style={styles.userTypeToggle}>
              <button
                style={{...styles.toggleBtn, ...(userType === 'candidate' ? styles.toggleActive : {})}}
                onClick={() => setUserType('candidate')}
              >
                👤 Candidate
              </button>
              <button
                style={{...styles.toggleBtn, ...(userType === 'recruiter' ? styles.toggleActive : {})}}
                onClick={() => setUserType('recruiter')}
              >
                🏢 Recruiter
              </button>
            </div>

            {error && <div style={styles.errorAlert}>{error}</div>}

            <form onSubmit={handleLogin}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Password</label>
                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>

              <button type="submit" style={styles.loginBtn} disabled={loading}>
                {loading ? 'Signing in...' : 'Sign In →'}
              </button>
            </form>

            <div style={styles.demoSection}>
              <p style={styles.demoNote}>Demo Credentials</p>
              <div style={styles.demoCredentials}>
                <div>📧 hire-me@anshumat.org</div>
                <div>🔑 HireMe@2025!</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#ffffff',
    position: 'relative',
    overflow: 'hidden'
  },
  backgroundDecor: {
    position: 'absolute',
    inset: 0,
    overflow: 'hidden',
    pointerEvents: 'none'
  },
  blob1: {
    position: 'absolute',
    top: '-20%',
    right: '-10%',
    width: '500px',
    height: '500px',
    background: 'radial-gradient(circle, rgba(99,102,241,0.08) 0%, rgba(99,102,241,0) 70%)',
    borderRadius: '50%'
  },
  blob2: {
    position: 'absolute',
    bottom: '-20%',
    left: '-10%',
    width: '600px',
    height: '600px',
    background: 'radial-gradient(circle, rgba(139,92,246,0.06) 0%, rgba(139,92,246,0) 70%)',
    borderRadius: '50%'
  },
  blob3: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: '800px',
    height: '800px',
    background: 'radial-gradient(circle, rgba(236,72,153,0.03) 0%, rgba(236,72,153,0) 70%)',
    borderRadius: '50%'
  },
  content: {
    maxWidth: '1280px',
    margin: '0 auto',
    padding: '80px 40px',
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '60px',
    position: 'relative',
    zIndex: 10,
    minHeight: '100vh',
    alignItems: 'center'
  },
  leftSection: {
    animation: 'fadeInUp 0.6s ease-out'
  },
  badge: {
    display: 'inline-block',
    background: '#f1f5f9',
    color: '#6366f1',
    padding: '8px 16px',
    borderRadius: '100px',
    fontSize: '14px',
    fontWeight: '500',
    marginBottom: '24px'
  },
  mainTitle: {
    fontSize: '52px',
    fontWeight: '800',
    lineHeight: '1.2',
    marginBottom: '24px',
    color: '#0f172a'
  },
  gradientText: {
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #ec489a)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  description: {
    fontSize: '18px',
    color: '#475569',
    lineHeight: '1.6',
    marginBottom: '32px',
    maxWidth: '500px'
  },
  features: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap'
  },
  feature: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '8px 16px',
    background: '#f8fafc',
    borderRadius: '100px',
    fontSize: '14px',
    color: '#334155'
  },
  featureIcon: {
    fontSize: '18px'
  },
  rightSection: {
    animation: 'fadeInUp 0.6s ease-out 0.2s both'
  },
  card: {
    background: 'white',
    borderRadius: '32px',
    padding: '40px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
    border: '1px solid #f1f5f9'
  },
  cardHeader: {
    textAlign: 'center',
    marginBottom: '32px'
  },
  cardTitle: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '8px'
  },
  cardSubtitle: {
    color: '#64748b',
    fontSize: '14px'
  },
  userTypeToggle: {
    display: 'flex',
    gap: '12px',
    marginBottom: '32px',
    background: '#f1f5f9',
    padding: '4px',
    borderRadius: '16px'
  },
  toggleBtn: {
    flex: 1,
    padding: '12px',
    border: 'none',
    borderRadius: '12px',
    background: 'transparent',
    color: '#64748b',
    fontWeight: '600',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  toggleActive: {
    background: 'white',
    color: '#6366f1',
    boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
  },
  errorAlert: {
    background: '#fef2f2',
    color: '#dc2626',
    padding: '12px',
    borderRadius: '12px',
    fontSize: '13px',
    marginBottom: '20px',
    textAlign: 'center'
  },
  inputGroup: {
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    fontSize: '14px',
    fontWeight: '500',
    color: '#334155',
    marginBottom: '8px'
  },
  input: {
    width: '100%',
    padding: '14px 16px',
    border: '1.5px solid #e2e8f0',
    borderRadius: '14px',
    fontSize: '15px',
    transition: 'all 0.2s',
    outline: 'none',
    fontFamily: 'inherit'
  },
  loginBtn: {
    width: '100%',
    padding: '14px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: 'white',
    border: 'none',
    borderRadius: '14px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '8px',
    transition: 'all 0.2s'
  },
  demoSection: {
    marginTop: '32px',
    paddingTop: '24px',
    borderTop: '1px solid #e2e8f0',
    textAlign: 'center'
  },
  demoNote: {
    fontSize: '12px',
    color: '#94a3b8',
    marginBottom: '12px'
  },
  demoCredentials: {
    background: '#f8fafc',
    padding: '12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontFamily: 'monospace',
    color: '#475569'
  }
};

export default LandingPage;