import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SubmissionConfirmation = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem('finalProfile');
    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }
  }, []);

  const downloadResume = () => {
    const resumeHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${profile?.personal?.fullName || 'Candidate'} - Resume</title>
          <style>
            body { font-family: Arial, sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; }
            h1 { color: #6366f1; }
            .section { margin-bottom: 24px; }
            .section-title { color: #334155; border-bottom: 2px solid #6366f1; padding-bottom: 8px; }
          </style>
        </head>
        <body>
          <h1>${profile?.personal?.fullName || 'Candidate'}</h1>
          <p>${profile?.personal?.email || ''} | ${profile?.personal?.phone || ''}</p>
          <div class="section">
            <h2 class="section-title">Skills</h2>
            <p>${(profile?.skills || []).join(', ')}</p>
          </div>
        </body>
      </html>
    `;
    const blob = new Blob([resumeHTML], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${profile?.personal?.fullName || 'resume'}_resume.html`;
    link.click();
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.successIcon}>✅</div>
        <h1 style={styles.title}>Profile Submitted Successfully!</h1>
        <p style={styles.message}>Your AI-powered profile has been submitted to recruiters.</p>
        
        <div style={styles.detailsCard}>
          <h3 style={styles.detailsTitle}>Submission Details</h3>
          <div style={styles.detailsGrid}>
            <div><strong>Candidate Name:</strong> {profile?.personal?.fullName || 'Not provided'}</div>
            <div><strong>Email:</strong> {profile?.personal?.email || 'Not provided'}</div>
            <div><strong>Skills:</strong> {(profile?.skills || []).length} skills added</div>
            <div><strong>Projects:</strong> {profile?.projects?.length || 0} projects added</div>
            <div><strong>Target Role:</strong> {profile?.role || 'Not specified'}</div>
            <div><strong>Profile Completion:</strong> 100%</div>
          </div>
        </div>
        
        <div style={styles.actionButtons}>
          <button onClick={downloadResume} style={styles.downloadBtn}>
            📄 Download Resume
          </button>
          <button onClick={() => navigate('/recruiter')} style={styles.dashboardBtn}>
            View Recruiter Dashboard →
          </button>
        </div>
        
        <div style={styles.nextSteps}>
          <h4>What happens next?</h4>
          <ul>
            <li>✓ Recruiters can now view your profile</li>
            <li>✓ You'll receive notifications when shortlisted</li>
            <li>✓ Your profile is searchable by skills and experience</li>
            <li>✓ You can update your profile anytime</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#f8fafc',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 24px'
  },
  card: {
    maxWidth: '600px',
    width: '100%',
    background: 'white',
    borderRadius: '32px',
    padding: '48px',
    textAlign: 'center',
    boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)'
  },
  successIcon: {
    fontSize: '80px',
    marginBottom: '24px'
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '12px'
  },
  message: {
    fontSize: '16px',
    color: '#64748b',
    marginBottom: '32px'
  },
  detailsCard: {
    background: '#f8fafc',
    borderRadius: '20px',
    padding: '24px',
    textAlign: 'left',
    marginBottom: '32px'
  },
  detailsTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '16px'
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
    fontSize: '14px',
    color: '#334155'
  },
  actionButtons: {
    display: 'flex',
    gap: '16px',
    marginBottom: '32px'
  },
  downloadBtn: {
    flex: 1,
    padding: '12px',
    background: 'white',
    border: '1.5px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#6366f1',
    cursor: 'pointer'
  },
  dashboardBtn: {
    flex: 1,
    padding: '12px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    border: 'none',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '500',
    color: 'white',
    cursor: 'pointer'
  },
  nextSteps: {
    textAlign: 'left',
    paddingTop: '24px',
    borderTop: '1px solid #e2e8f0'
  }
};

export default SubmissionConfirmation;