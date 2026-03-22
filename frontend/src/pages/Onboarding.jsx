import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Onboarding = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [userData, setUserData] = useState({
    fullName: '',
    email: '',
    phone: '',
    location: '',
    experience: ''
  });

  const handleInputChange = (e) => {
    setUserData({ ...userData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (step === 1 && userData.fullName && userData.email) {
      localStorage.setItem('candidateData', JSON.stringify(userData));
      setStep(2);
    } else if (step === 2) {
      navigate('/ai-builder');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.progressContainer}>
        <div style={styles.progressBar}>
          <div style={{...styles.progressFill, width: step === 1 ? '50%' : '100%'}}></div>
        </div>
        <div style={styles.stepIndicator}>
          <div style={{...styles.stepDot, ...(step >= 1 ? styles.stepActive : {})}}>1</div>
          <div style={{...styles.stepLine, ...(step >= 2 ? styles.stepLineActive : {})}}></div>
          <div style={{...styles.stepDot, ...(step >= 2 ? styles.stepActive : {})}}>2</div>
        </div>
      </div>

      <div style={styles.card}>
        {step === 1 && (
          <div style={styles.content}>
            <div style={styles.header}>
              <h2 style={styles.title}>Create Your Profile</h2>
              <p style={styles.subtitle}>Let's start with your basic information</p>
            </div>

            <div style={styles.form}>
              <div style={styles.inputGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  name="fullName"
                  placeholder="John Doe"
                  value={userData.fullName}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="john@example.com"
                  value={userData.email}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+1 234 567 8900"
                  value={userData.phone}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="San Francisco, CA"
                  value={userData.location}
                  onChange={handleInputChange}
                  style={styles.input}
                />
              </div>

              <div style={styles.inputGroup}>
                <label style={styles.label}>Years of Experience</label>
                <select
                  name="experience"
                  value={userData.experience}
                  onChange={handleInputChange}
                  style={styles.select}
                >
                  <option value="">Select experience</option>
                  <option value="0">Fresher (0-1 years)</option>
                  <option value="1">1-2 years</option>
                  <option value="3">3-5 years</option>
                  <option value="6">6+ years</option>
                </select>
              </div>
            </div>

            <button onClick={handleNext} style={styles.button}>
              Continue →
            </button>
          </div>
        )}

        {step === 2 && (
          <div style={styles.content}>
            <div style={styles.header}>
              <div style={styles.aiBadge}>
                <span style={styles.aiIcon}>🤖</span>
                <span>AI Assistant</span>
              </div>
              <h2 style={styles.title}>Welcome to AI-Powered Profile Building</h2>
              <p style={styles.subtitle}>I'll help you create a professional profile that stands out</p>
            </div>

            <div style={styles.aiMessage}>
              <div style={styles.aiAvatar}>
                <span style={styles.avatarEmoji}>🤖</span>
              </div>
              <div style={styles.messageBubble}>
                <p>Hello! I'm your AI recruitment assistant. I'll guide you through creating a comprehensive profile that showcases your skills effectively. Let's start by building your professional experience.</p>
                <p style={styles.messageNote}>✨ I'll help structure your experience, suggest relevant skills, and create a professional summary</p>
              </div>
            </div>

            <button onClick={handleNext} style={styles.button}>
              Start Building →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 20px'
  },
  progressContainer: {
    width: '100%',
    maxWidth: '600px',
    marginBottom: '40px'
  },
  progressBar: {
    background: '#e2e8f0',
    borderRadius: '100px',
    height: '8px',
    overflow: 'hidden',
    marginBottom: '16px'
  },
  progressFill: {
    height: '100%',
    background: 'linear-gradient(90deg, #6366f1, #8b5cf6)',
    borderRadius: '100px',
    transition: 'width 0.3s ease'
  },
  stepIndicator: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  },
  stepDot: {
    width: '32px',
    height: '32px',
    borderRadius: '50%',
    background: '#e2e8f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '14px',
    fontWeight: '600',
    color: '#64748b',
    transition: 'all 0.3s'
  },
  stepActive: {
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: 'white'
  },
  stepLine: {
    width: '40px',
    height: '2px',
    background: '#e2e8f0',
    transition: 'all 0.3s'
  },
  stepLineActive: {
    background: '#6366f1'
  },
  card: {
    width: '100%',
    maxWidth: '600px',
    background: 'white',
    borderRadius: '32px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.05), 0 10px 10px -5px rgba(0, 0, 0, 0.01)',
    overflow: 'hidden'
  },
  content: {
    padding: '40px'
  },
  header: {
    textAlign: 'center',
    marginBottom: '32px'
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '8px'
  },
  subtitle: {
    color: '#64748b',
    fontSize: '15px'
  },
  form: {
    marginBottom: '32px'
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
  select: {
    width: '100%',
    padding: '14px 16px',
    border: '1.5px solid #e2e8f0',
    borderRadius: '14px',
    fontSize: '15px',
    background: 'white',
    cursor: 'pointer'
  },
  button: {
    width: '100%',
    padding: '14px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: 'white',
    border: 'none',
    borderRadius: '14px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  aiBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: '#f1f5f9',
    padding: '6px 12px',
    borderRadius: '100px',
    fontSize: '13px',
    fontWeight: '500',
    color: '#6366f1',
    marginBottom: '16px'
  },
  aiIcon: {
    fontSize: '16px'
  },
  aiMessage: {
    display: 'flex',
    gap: '16px',
    marginBottom: '32px',
    background: '#f8fafc',
    padding: '20px',
    borderRadius: '20px'
  },
  aiAvatar: {
    width: '48px',
    height: '48px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0
  },
  avatarEmoji: {
    fontSize: '24px'
  },
  messageBubble: {
    flex: 1
  },
  messageNote: {
    marginTop: '8px',
    fontSize: '13px',
    color: '#6366f1'
  }
};

export default Onboarding;