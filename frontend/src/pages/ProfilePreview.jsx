import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ProfilePreview = () => {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({
    personal: {},
    experience: {},
    projects: [],
    skills: []
  });
  const [showSaveMessage, setShowSaveMessage] = useState(false);

  useEffect(() => {
    const personalData = JSON.parse(localStorage.getItem('candidateData') || '{}');
    const profileData = JSON.parse(localStorage.getItem('profileData') || '{}');
    const skillData = JSON.parse(localStorage.getItem('skillData') || '{}');
    
    setProfile({
      personal: personalData,
      experience: profileData.experience || {},
      projects: profileData.projects || [],
      skills: skillData.skills || [],
      role: skillData.role || ''
    });
  }, []);

  const autoSave = () => {
    localStorage.setItem('finalProfile', JSON.stringify(profile));
    setShowSaveMessage(true);
    setTimeout(() => setShowSaveMessage(false), 2000);
  };

  useEffect(() => {
    const interval = setInterval(autoSave, 30000);
    autoSave();
    return () => clearInterval(interval);
  }, [profile]);

  const generateResume = () => {
    const resumeHTML = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>${profile.personal.fullName || 'Candidate'} - Professional Resume</title>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { 
              font-family: 'Segoe UI', Arial, sans-serif; 
              max-width: 900px; 
              margin: 40px auto; 
              padding: 40px;
              background: #f5f5f5;
            }
            .resume-card {
              background: white;
              border-radius: 16px;
              box-shadow: 0 10px 40px rgba(0,0,0,0.1);
              padding: 40px;
            }
            h1 { 
              color: #6366f1; 
              font-size: 32px;
              margin-bottom: 8px;
            }
            .contact-info {
              color: #64748b;
              margin-bottom: 32px;
              padding-bottom: 20px;
              border-bottom: 2px solid #e2e8f0;
            }
            .section { 
              margin-bottom: 28px; 
            }
            .section-title { 
              color: #0f172a; 
              font-size: 20px;
              border-left: 4px solid #6366f1;
              padding-left: 12px;
              margin-bottom: 16px;
            }
            .skills { 
              display: flex; 
              flex-wrap: wrap; 
              gap: 10px; 
            }
            .skill { 
              background: #f1f5f9; 
              padding: 6px 14px; 
              border-radius: 20px; 
              font-size: 13px;
              color: #6366f1;
            }
            .job-title {
              font-size: 18px;
              font-weight: 600;
              color: #0f172a;
              margin-bottom: 4px;
            }
            .company {
              color: #64748b;
              margin-bottom: 12px;
              font-size: 14px;
            }
            .responsibilities {
              margin-left: 20px;
              color: #334155;
              line-height: 1.6;
            }
            .project-item {
              margin-bottom: 20px;
              padding: 16px;
              background: #f8fafc;
              border-radius: 12px;
            }
            .project-title {
              font-size: 16px;
              font-weight: 600;
              color: #6366f1;
              margin-bottom: 8px;
            }
          </style>
        </head>
        <body>
          <div class="resume-card">
            <h1>${profile.personal.fullName || 'Candidate'}</h1>
            <div class="contact-info">
              ${profile.personal.email || ''} | ${profile.personal.phone || ''} | ${profile.personal.location || ''}
            </div>
            
            <div class="section">
              <h2 class="section-title">Professional Experience</h2>
              <div class="job-title">${profile.experience.title || 'Software Developer'}</div>
              <div class="company">${profile.experience.company || 'Tech Company'} • ${profile.experience.duration || '2 years'}</div>
              <ul class="responsibilities">
                ${(profile.experience.responsibilities || []).map(r => `<li>${r}</li>`).join('')}
              </ul>
            </div>
            
            <div class="section">
              <h2 class="section-title">Key Projects</h2>
              ${(profile.projects || []).map(p => `
                <div class="project-item">
                  <div class="project-title">${p.title}</div>
                  <p style="margin-bottom: 8px; color: #475569;">${p.description}</p>
                  <div class="skills">
                    ${p.technologies.split(',').map(tech => `<span class="skill">${tech.trim()}</span>`).join('')}
                  </div>
                </div>
              `).join('')}
            </div>
            
            <div class="section">
              <h2 class="section-title">Technical Skills</h2>
              <div class="skills">
                ${(profile.skills || []).map(s => `<span class="skill">${s}</span>`).join('')}
              </div>
            </div>
          </div>
        </body>
      </html>
    `;
    
    const blob = new Blob([resumeHTML], { type: 'text/html' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${profile.personal.fullName || 'candidate'}_professional_resume.html`;
    link.click();
  };

  const shareProfile = () => {
    const profileUrl = `${window.location.origin}/candidate/${profile.personal.fullName?.toLowerCase().replace(/\s/g, '-') || 'demo-user'}`;
    navigator.clipboard.writeText(profileUrl);
    alert('✓ Profile link copied to clipboard! Share this link with recruiters.');
  };

  const submitProfile = () => {
    const finalProfileData = {
      ...profile,
      submissionDate: new Date().toISOString(),
      profileId: `PROF-${Date.now()}`,
      status: 'submitted'
    };
    localStorage.setItem('finalProfile', JSON.stringify(finalProfileData));
    localStorage.setItem('profileSubmitted', 'true');
    localStorage.setItem('submissionDate', new Date().toISOString());
    navigate('/submission-confirmation');
  };

  const calculateProfileCompletion = () => {
    let completion = 0;
    if (profile.personal.fullName) completion += 10;
    if (profile.personal.email) completion += 10;
    if (profile.personal.phone) completion += 5;
    if (profile.personal.location) completion += 5;
    if (profile.experience.title) completion += 15;
    if (profile.experience.responsibilities?.length > 0) completion += 15;
    if (profile.projects.length > 0) completion += 15;
    if (profile.skills.length > 0) completion += 15;
    if (profile.role) completion += 10;
    return completion;
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Review Your Profile</h1>
        <div style={styles.headerRight}>
          <div style={styles.completionBadge}>
            {calculateProfileCompletion()}% Complete
          </div>
          {showSaveMessage && <div style={styles.saveToast}>✓ Profile auto-saved</div>}
        </div>
      </div>
      
      <div style={styles.card}>
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <span style={styles.sectionIcon}>👤</span>
            <h3 style={styles.sectionTitle}>Personal Information</h3>
          </div>
          <div style={styles.infoGrid}>
            <div><strong>Full Name:</strong> {profile.personal.fullName || 'Not provided'}</div>
            <div><strong>Email Address:</strong> {profile.personal.email || 'Not provided'}</div>
            <div><strong>Phone Number:</strong> {profile.personal.phone || 'Not provided'}</div>
            <div><strong>Current Location:</strong> {profile.personal.location || 'Not provided'}</div>
            <div><strong>Years of Experience:</strong> {profile.personal.experience || '0'} years</div>
          </div>
        </div>
        
        {profile.experience.title && (
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <span style={styles.sectionIcon}>💼</span>
              <h3 style={styles.sectionTitle}>Work Experience</h3>
            </div>
            <div style={styles.experienceCard}>
              <h4 style={styles.expTitle}>{profile.experience.title}</h4>
              <p style={styles.expCompany}>{profile.experience.company} • {profile.experience.duration}</p>
              <ul style={styles.expList}>
                {(profile.experience.responsibilities || []).map((resp, idx) => (
                  <li key={idx}>{resp}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
        
        {profile.projects.length > 0 && (
          <div style={styles.section}>
            <div style={styles.sectionHeader}>
              <span style={styles.sectionIcon}>🚀</span>
              <h3 style={styles.sectionTitle}>Projects Portfolio ({profile.projects.length})</h3>
            </div>
            {profile.projects.map((project, idx) => (
              <div key={idx} style={styles.projectCard}>
                <h4 style={styles.projectTitle}>{project.title}</h4>
                <p style={styles.projectDesc}>{project.description}</p>
                <div style={styles.projectTech}>
                  <span>🛠️ Technologies:</span> {project.technologies}
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <span style={styles.sectionIcon}>⚡</span>
            <h3 style={styles.sectionTitle}>Skills & Expertise</h3>
          </div>
          <div style={styles.skillsContainer}>
            {(profile.skills || []).map((skill, idx) => (
              <span key={idx} style={styles.skillBadge}>{skill}</span>
            ))}
            {(profile.skills || []).length === 0 && (
              <p style={styles.emptyText}>No skills added yet. Add your skills to increase profile visibility.</p>
            )}
          </div>
          {profile.role && (
            <div style={styles.roleBadge}>
              <span>🎯 Target Role:</span> {profile.role}
            </div>
          )}
        </div>
        
        <div style={styles.previewNote}>
          <span style={styles.previewIcon}>ℹ️</span>
          <p>Your profile is complete and ready to be submitted. Recruiters will see this information exactly as shown above.</p>
        </div>
        
        <div style={styles.actionButtons}>
          <button onClick={generateResume} style={styles.exportBtn}>
            📄 Download Professional Resume
          </button>
          <button onClick={shareProfile} style={styles.shareBtn}>
            🔗 Share Profile Link
          </button>
          <button onClick={submitProfile} style={styles.submitBtn}>
            ✅ Submit Profile to Recruiters
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '40px 24px',
    minHeight: '100vh',
    background: '#f8fafc'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
    flexWrap: 'wrap',
    gap: '16px'
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #0f172a, #334155)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    margin: 0
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px'
  },
  completionBadge: {
    background: '#10b981',
    color: 'white',
    padding: '8px 20px',
    borderRadius: '100px',
    fontSize: '14px',
    fontWeight: '600'
  },
  saveToast: {
    background: '#10b981',
    color: 'white',
    padding: '8px 20px',
    borderRadius: '100px',
    fontSize: '14px',
    fontWeight: '500',
    animation: 'slideIn 0.3s ease-out'
  },
  card: {
    background: 'white',
    borderRadius: '28px',
    padding: '40px',
    boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05), 0 2px 4px -1px rgba(0,0,0,0.03)',
    border: '1px solid #e2e8f0'
  },
  section: {
    marginBottom: '36px',
    paddingBottom: '28px',
    borderBottom: '1px solid #e2e8f0'
  },
  sectionHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '20px'
  },
  sectionIcon: {
    fontSize: '26px'
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#0f172a',
    margin: 0
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '16px',
    fontSize: '15px',
    color: '#334155'
  },
  experienceCard: {
    background: '#f8fafc',
    padding: '24px',
    borderRadius: '20px',
    border: '1px solid #e2e8f0'
  },
  expTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '6px'
  },
  expCompany: {
    fontSize: '14px',
    color: '#64748b',
    marginBottom: '16px'
  },
  expList: {
    marginLeft: '20px',
    color: '#475569',
    fontSize: '14px',
    lineHeight: '1.7'
  },
  projectCard: {
    background: '#f8fafc',
    padding: '20px',
    borderRadius: '16px',
    marginBottom: '16px',
    border: '1px solid #e2e8f0',
    transition: 'all 0.2s'
  },
  projectTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#6366f1',
    marginBottom: '10px'
  },
  projectDesc: {
    fontSize: '14px',
    color: '#475569',
    marginBottom: '12px',
    lineHeight: '1.6'
  },
  projectTech: {
    fontSize: '13px',
    color: '#64748b',
    padding: '8px 12px',
    background: '#ffffff',
    borderRadius: '10px',
    display: 'inline-block'
  },
  skillsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '20px'
  },
  skillBadge: {
    background: '#f1f5f9',
    padding: '8px 18px',
    borderRadius: '100px',
    fontSize: '14px',
    color: '#6366f1',
    fontWeight: '500',
    transition: 'all 0.2s'
  },
  emptyText: {
    color: '#94a3b8',
    fontSize: '14px',
    fontStyle: 'italic'
  },
  roleBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px',
    background: '#f8fafc',
    padding: '10px 20px',
    borderRadius: '100px',
    fontSize: '14px',
    color: '#334155',
    border: '1px solid #e2e8f0'
  },
  previewNote: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    background: '#fefce8',
    padding: '16px 20px',
    borderRadius: '16px',
    marginBottom: '32px',
    border: '1px solid #fde047'
  },
  previewIcon: {
    fontSize: '20px'
  },
  actionButtons: {
    display: 'flex',
    gap: '16px',
    marginTop: '8px',
    flexWrap: 'wrap'
  },
  exportBtn: {
    flex: 1,
    padding: '14px 20px',
    background: 'white',
    border: '2px solid #e2e8f0',
    borderRadius: '16px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#6366f1',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  shareBtn: {
    flex: 1,
    padding: '14px 20px',
    background: 'white',
    border: '2px solid #e2e8f0',
    borderRadius: '16px',
    fontSize: '14px',
    fontWeight: '600',
    color: '#6366f1',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  submitBtn: {
    flex: 1,
    padding: '14px 20px',
    background: 'linear-gradient(135deg, #0f172a, #1e293b)',
    border: 'none',
    borderRadius: '16px',
    fontSize: '14px',
    fontWeight: '600',
    color: 'white',
    cursor: 'pointer',
    transition: 'all 0.2s'
  }
};

export default ProfilePreview;