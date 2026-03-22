import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const RecruiterDashboard = () => {
  const navigate = useNavigate();
  const [candidates, setCandidates] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [shortlisted, setShortlisted] = useState([]);
  const [filterSkill, setFilterSkill] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [sortBy, setSortBy] = useState('match');

  useEffect(() => {
    const savedProfile = localStorage.getItem('finalProfile');
    if (savedProfile) {
      const profile = JSON.parse(savedProfile);
      setCandidates([{
        id: 'demo-user',
        name: profile.personal?.fullName || 'Sarah Johnson',
        email: profile.personal?.email || 'sarah.johnson@example.com',
        phone: profile.personal?.phone || '+1 234 567 8900',
        location: profile.personal?.location || 'San Francisco, CA',
        skills: profile.skills || ['React.js', 'Node.js', 'TypeScript', 'MongoDB', 'Express.js'],
        role: profile.role || 'Full Stack Developer',
        experience: profile.personal?.experience || '3',
        projects: profile.projects?.length || 2,
        matchScore: 94,
        avatar: profile.personal?.fullName?.charAt(0) || 'S',
        availability: 'Immediate',
        appliedDate: '2024-03-15'
      }]);
    } else {
      setCandidates([
        {
          id: '1',
          name: 'Sarah Johnson',
          email: 'sarah.johnson@example.com',
          phone: '+1 234 567 8901',
          location: 'San Francisco, CA',
          skills: ['React.js', 'Node.js', 'TypeScript', 'MongoDB', 'Express.js', 'GraphQL'],
          role: 'Full Stack Developer',
          experience: '3',
          projects: 4,
          matchScore: 94,
          avatar: 'SJ',
          availability: 'Immediate',
          appliedDate: '2024-03-15'
        },
        {
          id: '2',
          name: 'Michael Chen',
          email: 'michael.chen@example.com',
          phone: '+1 234 567 8902',
          location: 'New York, NY',
          skills: ['Python', 'Django', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes'],
          role: 'Backend Developer',
          experience: '5',
          projects: 8,
          matchScore: 88,
          avatar: 'MC',
          availability: '2 weeks',
          appliedDate: '2024-03-14'
        },
        {
          id: '3',
          name: 'Emma Rodriguez',
          email: 'emma.r@example.com',
          phone: '+1 234 567 8903',
          location: 'Austin, TX',
          skills: ['UI/UX', 'Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Wireframing'],
          role: 'UI/UX Designer',
          experience: '4',
          projects: 6,
          matchScore: 91,
          avatar: 'ER',
          availability: 'Immediate',
          appliedDate: '2024-03-13'
        },
        {
          id: '4',
          name: 'David Kim',
          email: 'david.kim@example.com',
          phone: '+1 234 567 8904',
          location: 'Seattle, WA',
          skills: ['Java', 'Spring Boot', 'Microservices', 'Kafka', 'MongoDB'],
          role: 'Backend Developer',
          experience: '6',
          projects: 10,
          matchScore: 86,
          avatar: 'DK',
          availability: '1 month',
          appliedDate: '2024-03-12'
        }
      ]);
    }
  }, []);

  const toggleShortlist = (candidateId) => {
    if (shortlisted.includes(candidateId)) {
      setShortlisted(shortlisted.filter(id => id !== candidateId));
    } else {
      setShortlisted([...shortlisted, candidateId]);
    }
  };

  const getUniqueRoles = () => {
    const roles = [...new Set(candidates.map(c => c.role))];
    return ['All', ...roles];
  };

  const filteredCandidates = candidates
    .filter(candidate => {
      const matchesSearch = candidate.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           candidate.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           candidate.role.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSkill = !filterSkill || candidate.skills.some(s => 
        s.toLowerCase().includes(filterSkill.toLowerCase())
      );
      const matchesRole = !filterRole || filterRole === 'All' || candidate.role === filterRole;
      return matchesSearch && matchesSkill && matchesRole;
    })
    .sort((a, b) => {
      if (sortBy === 'match') return b.matchScore - a.matchScore;
      if (sortBy === 'experience') return parseInt(b.experience) - parseInt(a.experience);
      if (sortBy === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

  const getMatchColor = (score) => {
    if (score >= 90) return '#10b981';
    if (score >= 75) return '#f59e0b';
    return '#ef4444';
  };

  const getMatchText = (score) => {
    if (score >= 90) return 'Excellent Match';
    if (score >= 75) return 'Good Match';
    return 'Needs Review';
  };

  const getAvailabilityColor = (availability) => {
    if (availability === 'Immediate') return '#10b981';
    if (availability === '2 weeks') return '#f59e0b';
    return '#64748b';
  };

  const averageMatchScore = candidates.reduce((sum, c) => sum + c.matchScore, 0) / candidates.length;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Recruiter Dashboard</h1>
          <p style={styles.subtitle}>Find and evaluate top talent</p>
        </div>
        <div style={styles.stats}>
          <div style={styles.statCard}>
            <span style={styles.statValue}>{candidates.length}</span>
            <span style={styles.statLabel}>Total Candidates</span>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statValue}>{shortlisted.length}</span>
            <span style={styles.statLabel}>Shortlisted</span>
          </div>
          <div style={styles.statCard}>
            <span style={styles.statValue}>{Math.round(averageMatchScore)}%</span>
            <span style={styles.statLabel}>Avg. Match</span>
          </div>
        </div>
      </div>

      <div style={styles.filters}>
        <div style={styles.searchBar}>
          <span style={styles.searchIcon}>🔍</span>
          <input
            type="text"
            placeholder="Search by name, email, or role..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
        </div>
        
        <input
          type="text"
          placeholder="Filter by skill..."
          value={filterSkill}
          onChange={(e) => setFilterSkill(e.target.value)}
          style={styles.filterInput}
        />
        
        <select 
          value={filterRole} 
          onChange={(e) => setFilterRole(e.target.value)}
          style={styles.selectInput}
        >
          {getUniqueRoles().map(role => (
            <option key={role} value={role}>{role === 'All' ? 'All Roles' : role}</option>
          ))}
        </select>
        
        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          style={styles.selectInput}
        >
          <option value="match">Sort by Match Score</option>
          <option value="experience">Sort by Experience</option>
          <option value="name">Sort by Name</option>
        </select>
        
        <button onClick={() => navigate('/shortlist')} style={styles.shortlistBtn}>
          View Shortlisted ({shortlisted.length})
        </button>
      </div>

      <div style={styles.candidatesGrid}>
        {filteredCandidates.map(candidate => (
          <div key={candidate.id} style={styles.candidateCard}>
            <div style={styles.cardHeader}>
              <div style={styles.avatar}>{candidate.avatar}</div>
              <div style={styles.candidateInfo}>
                <h3 style={styles.candidateName}>{candidate.name}</h3>
                <p style={styles.candidateRole}>{candidate.role}</p>
                <div style={styles.candidateMeta}>
                  <span>📍 {candidate.location}</span>
                  <span>💼 {candidate.experience} years</span>
                  <span>📁 {candidate.projects} projects</span>
                </div>
              </div>
              <div style={styles.matchContainer}>
                <div style={{...styles.matchScore, background: getMatchColor(candidate.matchScore)}}>
                  {candidate.matchScore}%
                </div>
                <span style={styles.matchText}>{getMatchText(candidate.matchScore)}</span>
              </div>
            </div>
            
            <p style={styles.candidateEmail}>📧 {candidate.email}</p>
            <p style={styles.candidatePhone}>📞 {candidate.phone}</p>
            
            <div style={styles.skillsContainer}>
              {candidate.skills.slice(0, 4).map((skill, idx) => (
                <span key={idx} style={styles.skillTag}>{skill}</span>
              ))}
              {candidate.skills.length > 4 && (
                <span style={styles.skillMore}>+{candidate.skills.length - 4} more</span>
              )}
            </div>
            
            <div style={styles.availability}>
              <span style={styles.availabilityLabel}>Availability:</span>
              <span style={{...styles.availabilityValue, color: getAvailabilityColor(candidate.availability)}}>
                {candidate.availability}
              </span>
              <span style={styles.appliedDate}>Applied: {candidate.appliedDate}</span>
            </div>
            
            <div style={styles.cardActions}>
              <button 
                onClick={() => navigate(`/candidate/${candidate.id}`)}
                style={styles.viewBtn}
              >
                View Full Profile →
              </button>
              <button 
                onClick={() => toggleShortlist(candidate.id)}
                style={{...styles.shortlistAction, ...(shortlisted.includes(candidate.id) ? styles.shortlistedActive : {})}}
              >
                {shortlisted.includes(candidate.id) ? '★ Shortlisted' : '☆ Shortlist'}
              </button>
            </div>
          </div>
        ))}
      </div>
      
      {filteredCandidates.length === 0 && (
        <div style={styles.emptyState}>
          <div style={styles.emptyIcon}>🔍</div>
          <h3 style={styles.emptyTitle}>No candidates found</h3>
          <p style={styles.emptyText}>Try adjusting your search or filter criteria</p>
          <button onClick={() => {
            setSearchTerm('');
            setFilterSkill('');
            setFilterRole('');
          }} style={styles.clearBtn}>
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1400px',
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
    gap: '20px'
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
  stats: {
    display: 'flex',
    gap: '16px'
  },
  statCard: {
    background: 'white',
    padding: '12px 24px',
    borderRadius: '16px',
    textAlign: 'center',
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
    border: '1px solid #e2e8f0',
    minWidth: '100px'
  },
  statValue: {
    display: 'block',
    fontSize: '28px',
    fontWeight: '700',
    color: '#6366f1'
  },
  statLabel: {
    fontSize: '12px',
    color: '#64748b'
  },
  filters: {
    display: 'flex',
    gap: '16px',
    marginBottom: '32px',
    flexWrap: 'wrap'
  },
  searchBar: {
    flex: 2,
    display: 'flex',
    alignItems: 'center',
    background: 'white',
    border: '1px solid #e2e8f0',
    borderRadius: '14px',
    padding: '0 16px'
  },
  searchIcon: {
    fontSize: '18px',
    color: '#94a3b8'
  },
  searchInput: {
    flex: 1,
    padding: '12px 12px',
    border: 'none',
    outline: 'none',
    fontSize: '14px',
    background: 'transparent'
  },
  filterInput: {
    flex: 1,
    padding: '12px 16px',
    border: '1px solid #e2e8f0',
    borderRadius: '14px',
    fontSize: '14px',
    outline: 'none',
    background: 'white'
  },
  selectInput: {
    padding: '12px 16px',
    border: '1px solid #e2e8f0',
    borderRadius: '14px',
    fontSize: '14px',
    outline: 'none',
    background: 'white',
    cursor: 'pointer'
  },
  shortlistBtn: {
    padding: '12px 24px',
    background: '#0f172a',
    color: 'white',
    border: 'none',
    borderRadius: '14px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  candidatesGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))',
    gap: '24px'
  },
  candidateCard: {
    background: 'white',
    borderRadius: '20px',
    padding: '24px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    border: '1px solid #e2e8f0',
    transition: 'all 0.2s',
    cursor: 'pointer'
  },
  cardHeader: {
    display: 'flex',
    gap: '16px',
    marginBottom: '16px'
  },
  avatar: {
    width: '64px',
    height: '64px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    borderRadius: '20px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: 'white',
    fontWeight: '600',
    fontSize: '20px',
    flexShrink: 0
  },
  candidateInfo: {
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
    color: '#6366f1',
    marginBottom: '8px'
  },
  candidateMeta: {
    display: 'flex',
    gap: '12px',
    fontSize: '11px',
    color: '#64748b'
  },
  matchContainer: {
    textAlign: 'right'
  },
  matchScore: {
    padding: '6px 12px',
    borderRadius: '100px',
    fontSize: '14px',
    fontWeight: '700',
    color: 'white',
    display: 'inline-block'
  },
  matchText: {
    display: 'block',
    fontSize: '10px',
    marginTop: '4px',
    color: '#64748b'
  },
  candidateEmail: {
    fontSize: '13px',
    color: '#64748b',
    marginBottom: '4px'
  },
  candidatePhone: {
    fontSize: '13px',
    color: '#64748b',
    marginBottom: '12px'
  },
  skillsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
    marginBottom: '16px'
  },
  skillTag: {
    background: '#f1f5f9',
    padding: '4px 12px',
    borderRadius: '100px',
    fontSize: '11px',
    color: '#334155'
  },
  skillMore: {
    background: '#e2e8f0',
    padding: '4px 12px',
    borderRadius: '100px',
    fontSize: '11px',
    color: '#64748b'
  },
  availability: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '20px',
    padding: '10px',
    background: '#f8fafc',
    borderRadius: '12px',
    fontSize: '12px'
  },
  availabilityLabel: {
    color: '#64748b'
  },
  availabilityValue: {
    fontWeight: '600'
  },
  appliedDate: {
    marginLeft: 'auto',
    color: '#94a3b8'
  },
  cardActions: {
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
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  shortlistAction: {
    flex: 1,
    padding: '10px',
    background: '#f1f5f9',
    color: '#475569',
    border: 'none',
    borderRadius: '12px',
    fontSize: '14px',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  shortlistedActive: {
    background: '#6366f1',
    color: 'white'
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
  clearBtn: {
    padding: '10px 24px',
    background: '#f1f5f9',
    border: 'none',
    borderRadius: '10px',
    color: '#6366f1',
    cursor: 'pointer'
  }
};

export default RecruiterDashboard;