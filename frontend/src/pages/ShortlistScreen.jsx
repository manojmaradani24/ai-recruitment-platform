import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ShortlistScreen = () => {
  const navigate = useNavigate();
  const [shortlistedCandidates, setShortlistedCandidates] = useState([]);

  useEffect(() => {
    const savedProfile = localStorage.getItem('finalProfile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setShortlistedCandidates([{
        id: 'demo-user',
        name: profile.personal?.fullName || 'Sarah Johnson',
        email: profile.personal?.email || 'sarah.johnson@example.com',
        skills: profile.skills || ['React.js', 'Node.js', 'JavaScript', 'MongoDB'],
        role: profile.role || 'Full Stack Developer',
        matchScore: 94,
        avatar: profile.personal?.fullName?.charAt(0) || 'S'
      }]);
    } else {
      setShortlistedCandidates([
        {
          id: '1',
          name: 'Sarah Johnson',
          email: 'sarah.johnson@example.com',
          skills: ['React.js', 'Node.js', 'TypeScript', 'MongoDB'],
          role: 'Full Stack Developer',
          matchScore: 94,
          avatar: 'S'
        },
        {
          id: '2',
          name: 'Michael Chen',
          email: 'michael.chen@example.com',
          skills: ['Python', 'Django', 'PostgreSQL', 'AWS'],
          role: 'Backend Developer',
          matchScore: 88,
          avatar: 'M'
        }
      ]);
    }
  }, []);

  const removeFromShortlist = (candidateId) => {
    setShortlistedCandidates(shortlistedCandidates.filter(c => c.id !== candidateId));
  };

  const getMatchColor = (score) => {
    if (score >= 90) return '#10b981';
    if (score >= 75) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button onClick={() => navigate('/recruiter')} style={styles.backBtn}>
          ← Back to Dashboard
        </button>
        <div>
          <h1 style={styles.title}>Shortlisted Candidates</h1>
          <p style={styles.subtitle}>{shortlistedCandidates.length} candidates shortlisted</p>
        </div>
      </div>
      
      <div style={styles.grid}>
        {shortlistedCandidates.map(candidate => (
          <div key={candidate.id} style={styles.card}>
            <div style={styles.cardHeader}>
              <div style={styles.avatar}>{candidate.avatar}</div>
              <div style={styles.cardInfo}>
                <h3 style={styles.candidateName}>{candidate.name}</h3>
                <p style={styles.candidateRole}>{candidate.role}</p>
              </div>
              <div style={{...styles.matchBadge, background: getMatchColor(candidate.matchScore)}}>
                {candidate.matchScore}% Match
              </div>
            </div>
            <p style={styles.email}>{candidate.email}</p>
            <div style={styles.skills}>
              {candidate.skills.slice(0, 3).map((skill, idx) => (
                <span key={idx} style={styles.skillTag}>{skill}</span>
              ))}
              {candidate.skills.length > 3 && (
                <span style={styles.skillMore}>+{candidate.skills.length - 3}</span>
              )}
            </div>
            <div style={styles.actions}>
              <button 
                onClick={() => navigate(`/candidate/${candidate.id}`)}
                style={styles.viewBtn}
              >
                View Full Profile →
              </button>
              <button 
                onClick={() => removeFromShortlist(candidate.id)}
                style={styles.removeBtn}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {shortlistedCandidates.length === 0 && (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>📋</div>
          <h3 style={styles.emptyTitle}>No candidates shortlisted yet</h3>
          <p style={styles.emptyText}>Start shortlisting candidates from the dashboard</p>
          <button onClick={() => navigate('/recruiter')} style={styles.emptyBtn}>
            Browse Candidates →
          </button>
        </div>
      )}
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
    marginBottom: '32px'
  },
  backBtn: {
    background: 'none',
    border: 'none',
    color: '#6366f1',
    fontSize: '14px',
    cursor: 'pointer',
    marginBottom: '20px',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px'
  },
  title: {
    fontSize: '32px',
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: '8px'
  },
  subtitle: {
    color: '#64748b',
    fontSize: '15px'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
    gap: '24px'
  },
  card: {
    background: 'white',
    borderRadius: '20px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    border: '1px solid #e2e8f0',
    borderLeft: '4px solid #6366f1',
    transition: 'all 0.2s'
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '16px'
  },
  avatar: {
    width: '48px',
    height: '48px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    borderRadius: '14px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: '600',
    fontSize: '18px'
  },
  cardInfo: {
    flex: 1
  },
  candidateName: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '4px'
  },
  candidateRole: {
    fontSize: '13px',
    color: '#6366f1'
  },
  matchBadge: {
    padding: '4px 10px',
    borderRadius: '100px',
    fontSize: '12px',
    fontWeight: '600',
    color: 'white'
  },
  email: {
    fontSize: '13px',
    color: '#64748b',
    marginBottom: '12px'
  },
  skills: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '20px'
  },
  skillTag: {
    background: '#f1f5f9',
    padding: '4px 12px',
    borderRadius: '100px',
    fontSize: '12px',
    color: '#334155'
  },
  skillMore: {
    background: '#e2e8f0',
    padding: '4px 12px',
    borderRadius: '100px',
    fontSize: '12px',
    color: '#64748b'
  },
  actions: {
    display: 'flex',
    gap: '12px'
  },
  viewBtn: {
    flex: 1,
    padding: '10px',
    background: '#f1f5f9',
    color: '#6366f1',
    border: 'none',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer'
  },
  removeBtn: {
    flex: 1,
    padding: '10px',
    background: '#fef2f2',
    color: '#ef4444',
    border: 'none',
    borderRadius: '12px',
    fontSize: '14px',
    cursor: 'pointer'
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 40px',
    background: 'white',
    borderRadius: '24px',
    border: '1px solid #e2e8f0'
  },
  emptyIcon: {
    fontSize: '64px',
    marginBottom: '20px'
  },
  emptyTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '8px'
  },
  emptyText: {
    color: '#64748b',
    marginBottom: '24px'
  },
  emptyBtn: {
    padding: '12px 24px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer'
  }
};

export default ShortlistScreen;