import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const CandidateProfile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [candidate, setCandidate] = useState(null);

  useEffect(() => {
    const savedProfile = localStorage.getItem('finalProfile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setCandidate({
        id: 'demo-user',
        name: profile.personal?.fullName || 'Sarah Johnson',
        email: profile.personal?.email || 'sarah.johnson@example.com',
        phone: profile.personal?.phone || '+1 234 567 8900',
        location: profile.personal?.location || 'San Francisco, CA',
        experience: profile.experience || {
          title: 'Frontend Developer',
          company: 'Tech Solutions Inc.',
          duration: '3 years',
          responsibilities: [
            'Developed responsive web applications using React.js',
            'Collaborated with design team on UI implementation',
            'Optimized application performance achieving 95% Lighthouse score'
          ]
        },
        projects: profile.projects || [
          {
            title: 'E-Commerce Platform',
            description: 'Built a full-featured e-commerce platform',
            technologies: 'React, Node.js, MongoDB'
          }
        ],
        skills: profile.skills || ['React.js', 'Node.js', 'JavaScript', 'MongoDB'],
        role: profile.role || 'Full Stack Developer'
      });
    } else {
      setCandidate({
        id: 'demo-user',
        name: 'Sarah Johnson',
        email: 'sarah.johnson@example.com',
        phone: '+1 234 567 8900',
        location: 'San Francisco, CA',
        experience: {
          title: 'Frontend Developer',
          company: 'Tech Solutions Inc.',
          duration: '3 years',
          responsibilities: [
            'Developed responsive web applications using React.js',
            'Collaborated with design team on UI implementation',
            'Optimized application performance'
          ]
        },
        projects: [
          {
            title: 'E-Commerce Platform',
            description: 'Built a full-featured e-commerce platform',
            technologies: 'React, Node.js, MongoDB'
          }
        ],
        skills: ['React.js', 'Node.js', 'JavaScript', 'MongoDB'],
        role: 'Full Stack Developer'
      });
    }
  }, []);

  if (!candidate) return <div style={styles.loading}>Loading...</div>;

  return (
    <div style={styles.container}>
      <button onClick={() => navigate('/recruiter')} style={styles.backBtn}>
        ← Back to Dashboard
      </button>
      
      <div style={styles.profileHeader}>
        <div style={styles.avatar}>
          {candidate.name.charAt(0)}{candidate.name.split(' ')[1]?.charAt(0) || ''}
        </div>
        <div style={styles.headerInfo}>
          <h1 style={styles.name}>{candidate.name}</h1>
          <p style={styles.role}>{candidate.role}</p>
          <div style={styles.contactInfo}>
            <span>📧 {candidate.email}</span>
            <span>📞 {candidate.phone}</span>
            <span>📍 {candidate.location}</span>
          </div>
        </div>
      </div>
      
      <div style={styles.content}>
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Work Experience</h3>
          <div style={styles.experienceCard}>
            <h4 style={styles.experienceTitle}>{candidate.experience.title}</h4>
            <p style={styles.company}>{candidate.experience.company} • {candidate.experience.duration}</p>
            <ul style={styles.responsibilities}>
              {candidate.experience.responsibilities.map((resp, idx) => (
                <li key={idx}>{resp}</li>
              ))}
            </ul>
          </div>
        </div>
        
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Projects</h3>
          {candidate.projects.map((project, idx) => (
            <div key={idx} style={styles.projectCard}>
              <h4 style={styles.projectTitle}>{project.title}</h4>
              <p style={styles.projectDesc}>{project.description}</p>
              <div style={styles.techStack}>
                {project.technologies.split(',').map((tech, i) => (
                  <span key={i} style={styles.techTag}>{tech.trim()}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Skills</h3>
          <div style={styles.skillsContainer}>
            {candidate.skills.map((skill, idx) => (
              <span key={idx} style={styles.skillBadge}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '900px',
    margin: '0 auto',
    padding: '40px 24px',
    minHeight: '100vh',
    background: '#f8fafc'
  },
  backBtn: {
    background: 'none',
    border: 'none',
    color: '#6366f1',
    fontSize: '14px',
    cursor: 'pointer',
    marginBottom: '24px',
    padding: '8px 0',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px'
  },
  loading: {
    textAlign: 'center',
    padding: '60px',
    color: '#64748b'
  },
  profileHeader: {
    background: 'white',
    borderRadius: '24px',
    padding: '32px',
    display: 'flex',
    gap: '32px',
    marginBottom: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    border: '1px solid #e2e8f0'
  },
  avatar: {
    width: '100px',
    height: '100px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    borderRadius: '24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '36px',
    fontWeight: '600',
    color: 'white'
  },
  headerInfo: {
    flex: 1
  },
  name: {
    fontSize: '28px',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '8px'
  },
  role: {
    fontSize: '16px',
    color: '#6366f1',
    marginBottom: '12px'
  },
  contactInfo: {
    display: 'flex',
    gap: '24px',
    flexWrap: 'wrap',
    fontSize: '14px',
    color: '#64748b'
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px'
  },
  section: {
    background: 'white',
    borderRadius: '20px',
    padding: '28px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    border: '1px solid #e2e8f0'
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '20px'
  },
  experienceCard: {
    background: '#f8fafc',
    padding: '20px',
    borderRadius: '16px'
  },
  experienceTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '4px'
  },
  company: {
    fontSize: '13px',
    color: '#64748b',
    marginBottom: '12px'
  },
  responsibilities: {
    marginLeft: '20px',
    color: '#475569',
    fontSize: '14px',
    lineHeight: '1.6'
  },
  projectCard: {
    background: '#f8fafc',
    padding: '20px',
    borderRadius: '16px',
    marginBottom: '16px'
  },
  projectTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#6366f1',
    marginBottom: '8px'
  },
  projectDesc: {
    fontSize: '13px',
    color: '#475569',
    marginBottom: '12px'
  },
  techStack: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  techTag: {
    background: '#e2e8f0',
    padding: '4px 12px',
    borderRadius: '100px',
    fontSize: '12px',
    color: '#334155'
  },
  skillsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px'
  },
  skillBadge: {
    background: '#f1f5f9',
    padding: '8px 16px',
    borderRadius: '100px',
    fontSize: '14px',
    color: '#6366f1',
    fontWeight: '500'
  }
};

export default CandidateProfile;