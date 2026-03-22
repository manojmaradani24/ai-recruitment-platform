import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SkillsInput = () => {
  const navigate = useNavigate();
  const [skills, setSkills] = useState([]);
  const [currentSkill, setCurrentSkill] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [role, setRole] = useState('');

  const roleSuggestions = [
    'Frontend Developer', 'Backend Developer', 'Full Stack Developer',
    'Data Scientist', 'UI/UX Designer', 'DevOps Engineer', 'Product Manager'
  ];

  const skillSuggestions = {
    'Frontend Developer': ['React.js', 'JavaScript', 'TypeScript', 'CSS3', 'HTML5', 'Next.js', 'Tailwind CSS'],
    'Backend Developer': ['Node.js', 'Python', 'Java', 'SQL', 'MongoDB', 'REST APIs', 'Docker'],
    'Full Stack Developer': ['React.js', 'Node.js', 'JavaScript', 'MongoDB', 'Express.js', 'Git', 'REST APIs'],
    'Data Scientist': ['Python', 'Machine Learning', 'Pandas', 'NumPy', 'SQL', 'TensorFlow'],
    'UI/UX Designer': ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Wireframing'],
    'DevOps Engineer': ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Linux', 'CI/CD'],
    'Product Manager': ['Agile', 'Scrum', 'Product Strategy', 'User Stories', 'Analytics']
  };

  const addSkill = () => {
    if (currentSkill && !skills.includes(currentSkill)) {
      setSkills([...skills, currentSkill]);
      setCurrentSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    const recSkills = skillSuggestions[selectedRole] || [];
    setSuggestions(recSkills);
  };

  const saveAndContinue = () => {
    const skillData = { skills, role };
    localStorage.setItem('skillData', JSON.stringify(skillData));
    navigate('/preview');
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Skills & Expertise</h1>
        <div style={styles.progressBadge}>Profile Completion: 70%</div>
      </div>

      <div style={styles.card}>
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>What role are you targeting?</h3>
          <div style={styles.roleButtons}>
            {roleSuggestions.map(r => (
              <button
                key={r}
                style={{...styles.roleBtn, ...(role === r ? styles.roleBtnActive : {})}}
                onClick={() => handleRoleSelect(r)}
              >
                {r}
              </button>
            ))}
          </div>
          
          {role && suggestions.length > 0 && (
            <div style={styles.aiRecommendation}>
              <div style={styles.aiBadge}>
                <span>🤖 AI Recommendation</span>
              </div>
              <p style={styles.recommendText}>Based on {role} role, we recommend adding these skills:</p>
              <div style={styles.suggestedSkills}>
                {suggestions.map(skill => (
                  <button
                    key={skill}
                    style={styles.suggestBtn}
                    onClick={() => {
                      if (!skills.includes(skill)) {
                        setSkills([...skills, skill]);
                      }
                    }}
                  >
                    + {skill}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div style={styles.section}>
          <h3 style={styles.sectionTitle}>Your Skills</h3>
          <div style={styles.skillInputContainer}>
            <input
              type="text"
              placeholder="Type a skill and press Enter..."
              value={currentSkill}
              onChange={(e) => setCurrentSkill(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addSkill()}
              style={styles.skillInput}
            />
            <button onClick={addSkill} style={styles.addBtn}>
              Add Skill
            </button>
          </div>
          
          <div style={styles.skillsList}>
            {skills.map((skill, idx) => (
              <div key={idx} style={styles.skillTag}>
                {skill}
                <span onClick={() => removeSkill(skill)} style={styles.removeSkill}>×</span>
              </div>
            ))}
            {skills.length === 0 && (
              <p style={styles.emptySkills}>No skills added yet. Add your skills above.</p>
            )}
          </div>
        </div>
        
        <button onClick={saveAndContinue} style={styles.continueBtn}>
          Review Profile →
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '800px',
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
    WebkitTextFillColor: 'transparent'
  },
  progressBadge: {
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: 'white',
    padding: '8px 20px',
    borderRadius: '100px',
    fontSize: '14px',
    fontWeight: '500'
  },
  card: {
    background: 'white',
    borderRadius: '24px',
    padding: '32px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    border: '1px solid #e2e8f0'
  },
  section: {
    marginBottom: '32px'
  },
  sectionTitle: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '16px'
  },
  roleButtons: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginBottom: '24px'
  },
  roleBtn: {
    padding: '10px 20px',
    border: '1.5px solid #e2e8f0',
    background: 'white',
    color: '#475569',
    borderRadius: '100px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  roleBtnActive: {
    background: '#6366f1',
    borderColor: '#6366f1',
    color: 'white'
  },
  aiRecommendation: {
    background: '#f8fafc',
    padding: '20px',
    borderRadius: '16px',
    marginTop: '16px'
  },
  aiBadge: {
    display: 'inline-block',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    padding: '4px 12px',
    borderRadius: '100px',
    fontSize: '12px',
    color: 'white',
    marginBottom: '12px'
  },
  recommendText: {
    fontSize: '13px',
    color: '#334155',
    marginBottom: '12px'
  },
  suggestedSkills: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px'
  },
  suggestBtn: {
    padding: '6px 14px',
    background: 'white',
    border: '1px solid #e2e8f0',
    borderRadius: '100px',
    fontSize: '12px',
    color: '#6366f1',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  skillInputContainer: {
    display: 'flex',
    gap: '12px',
    marginBottom: '20px'
  },
  skillInput: {
    flex: 1,
    padding: '12px 16px',
    border: '1.5px solid #e2e8f0',
    borderRadius: '14px',
    fontSize: '14px',
    outline: 'none'
  },
  addBtn: {
    padding: '12px 24px',
    background: '#f1f5f9',
    border: '1.5px solid #e2e8f0',
    borderRadius: '14px',
    fontSize: '14px',
    fontWeight: '500',
    color: '#6366f1',
    cursor: 'pointer'
  },
  skillsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    minHeight: '80px'
  },
  skillTag: {
    background: '#f1f5f9',
    padding: '8px 16px',
    borderRadius: '100px',
    fontSize: '14px',
    color: '#6366f1',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '8px'
  },
  removeSkill: {
    cursor: 'pointer',
    fontSize: '18px',
    fontWeight: 'bold',
    color: '#94a3b8'
  },
  emptySkills: {
    color: '#94a3b8',
    fontSize: '13px',
    fontStyle: 'italic'
  },
  continueBtn: {
    width: '100%',
    padding: '14px',
    background: 'linear-gradient(135deg, #0f172a, #1e293b)',
    color: 'white',
    border: 'none',
    borderRadius: '14px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '24px'
  }
};

export default SkillsInput;