import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AIProfileBuilder = () => {
  const navigate = useNavigate();
  const [experienceText, setExperienceText] = useState('');
  const [aiStructured, setAiStructured] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [projects, setProjects] = useState([]);
  const [currentProject, setCurrentProject] = useState({
    title: '',
    description: '',
    technologies: ''
  });
  const [showToast, setShowToast] = useState(false);

  const analyzeExperience = () => {
    if (!experienceText.trim()) return;
    
    setIsAnalyzing(true);
    
    setTimeout(() => {
      const text = experienceText.toLowerCase();
      
      let structured = {
        title: "",
        company: "",
        duration: "2 years",
        responsibilities: []
      };
      
      if (text.includes('react') || text.includes('frontend') || text.includes('ui')) {
        structured.title = "Frontend Developer";
        structured.company = "Tech Company";
        structured.responsibilities = [
          "Developed responsive web applications using React.js with 40% performance improvement",
          "Collaborated with UX designers to implement pixel-perfect interfaces",
          "Implemented state management using Redux and Context API",
          "Optimized application loading speed from 3.2s to 1.5s"
        ];
      } 
      else if (text.includes('node') || text.includes('backend') || text.includes('api')) {
        structured.title = "Backend Developer";
        structured.company = "Software Solutions Inc.";
        structured.responsibilities = [
          "Designed and implemented RESTful APIs handling 10K+ requests daily",
          "Optimized database queries reducing response time by 35%",
          "Implemented authentication and authorization using JWT",
          "Integrated third-party services and payment gateways"
        ];
      }
      else if (text.includes('full stack') || (text.includes('react') && text.includes('node'))) {
        structured.title = "Full Stack Developer";
        structured.company = "Digital Innovations";
        structured.responsibilities = [
          "Built end-to-end web applications using MERN stack",
          "Designed database schemas and optimized queries for 50% faster retrieval",
          "Implemented real-time features using WebSockets",
          "Deployed applications on AWS with 99.9% uptime"
        ];
      }
      else if (text.includes('data') || text.includes('python') || text.includes('machine')) {
        structured.title = "Data Scientist";
        structured.company = "Analytics Hub";
        structured.responsibilities = [
          "Analyzed large datasets to identify business insights",
          "Built machine learning models with 85% accuracy",
          "Created interactive dashboards for data visualization",
          "Automated data processing pipelines saving 20 hours weekly"
        ];
      }
      else {
        structured.title = "Software Developer";
        structured.company = "Tech Solutions Inc.";
        structured.responsibilities = [
          "Developed and maintained web applications using modern frameworks",
          "Collaborated with cross-functional teams to deliver features on schedule",
          "Wrote clean, maintainable code with 90% test coverage",
          "Participated in code reviews and mentored junior developers"
        ];
      }
      
      const sentences = experienceText.split(/[.!?]+/);
      if (sentences.length > 1 && sentences[0].trim().length > 10) {
        const customResponsibility = sentences[0].trim();
        if (customResponsibility.length > 20 && customResponsibility.length < 150) {
          structured.responsibilities.unshift(customResponsibility);
          structured.responsibilities = structured.responsibilities.slice(0, 4);
        }
      }
      
      setAiStructured(structured);
      setIsAnalyzing(false);
      setShowToast(true);
      setTimeout(() => setShowToast(false), 2000);
    }, 1500);
  };

  const addProject = () => {
    if (currentProject.title && currentProject.description) {
      setProjects([...projects, currentProject]);
      setCurrentProject({ title: '', description: '', technologies: '' });
    }
  };

  const saveAndContinue = () => {
    const profileData = {
      experience: aiStructured,
      projects: projects,
      rawExperience: experienceText
    };
    localStorage.setItem('profileData', JSON.stringify(profileData));
    navigate('/skills');
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>AI Profile Builder</h1>
        <div style={styles.progressBadge}>Profile Progress: 40%</div>
      </div>

      {showToast && (
        <div style={styles.toast}>
          ✓ AI analysis complete! Your experience has been structured professionally.
        </div>
      )}

      <div style={styles.grid}>
        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.cardIcon}>📝</span>
            <h3 style={styles.cardTitle}>Experience Analysis</h3>
          </div>
          <p style={styles.cardDesc}>Describe your work experience in your own words, and our AI will structure it professionally with action verbs and quantifiable achievements.</p>
          
          <textarea
            placeholder="Example: I worked as a frontend developer for 2 years at a tech startup. I built React applications, improved performance by 40%, collaborated with designers, and implemented responsive designs that increased user engagement by 25%..."
            value={experienceText}
            onChange={(e) => setExperienceText(e.target.value)}
            style={styles.textarea}
            rows={6}
          />
          
          <button onClick={analyzeExperience} disabled={isAnalyzing} style={styles.aiButton}>
            {isAnalyzing ? (
              <>
                <span style={styles.spinner}></span>
                AI Analyzing...
              </>
            ) : (
              '✨ Analyze with AI'
            )}
          </button>
          
          {aiStructured && (
            <div style={styles.aiResult}>
              <div style={styles.resultBadge}>
                <span>🤖 AI Structured Result</span>
              </div>
              <div style={styles.experienceCard}>
                <h4 style={styles.experienceTitle}>{aiStructured.title}</h4>
                <p style={styles.experienceCompany}>{aiStructured.company} • {aiStructured.duration}</p>
                <ul style={styles.responsibilitiesList}>
                  {aiStructured.responsibilities.map((resp, idx) => (
                    <li key={idx}>{resp}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        <div style={styles.card}>
          <div style={styles.cardHeader}>
            <span style={styles.cardIcon}>🚀</span>
            <h3 style={styles.cardTitle}>Projects Portfolio</h3>
          </div>
          <p style={styles.cardDesc}>Add your best projects to showcase your skills and experience.</p>
          
          <input
            type="text"
            placeholder="Project Title (e.g., E-Commerce Platform)"
            value={currentProject.title}
            onChange={(e) => setCurrentProject({...currentProject, title: e.target.value})}
            style={styles.input}
          />
          <textarea
            placeholder="Project Description (Describe what you built, your role, and the impact)"
            value={currentProject.description}
            onChange={(e) => setCurrentProject({...currentProject, description: e.target.value})}
            style={styles.textareaSmall}
            rows={3}
          />
          <input
            type="text"
            placeholder="Technologies Used (e.g., React, Node.js, MongoDB, AWS)"
            value={currentProject.technologies}
            onChange={(e) => setCurrentProject({...currentProject, technologies: e.target.value})}
            style={styles.input}
          />
          <button onClick={addProject} style={styles.secondaryButton}>
            + Add Project
          </button>
          
          {projects.length > 0 && (
            <div style={styles.projectsList}>
              <h4 style={styles.sectionTitle}>Your Projects ({projects.length})</h4>
              {projects.map((project, idx) => (
                <div key={idx} style={styles.projectItem}>
                  <div>
                    <h5 style={styles.projectTitle}>{project.title}</h5>
                    <p style={styles.projectDesc}>{project.description}</p>
                    <span style={styles.projectTech}>🔧 {project.technologies}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <button onClick={saveAndContinue} style={styles.continueButton}>
        Continue to Skills →
      </button>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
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
  toast: {
    position: 'fixed',
    bottom: '24px',
    right: '24px',
    background: '#10b981',
    color: 'white',
    padding: '12px 24px',
    borderRadius: '12px',
    zIndex: 1000,
    animation: 'slideIn 0.3s ease-out'
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))',
    gap: '24px',
    marginBottom: '32px'
  },
  card: {
    background: 'white',
    borderRadius: '24px',
    padding: '28px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
    border: '1px solid #e2e8f0'
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '12px'
  },
  cardIcon: {
    fontSize: '28px'
  },
  cardTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: '#0f172a'
  },
  cardDesc: {
    color: '#64748b',
    fontSize: '14px',
    marginBottom: '20px'
  },
  textarea: {
    width: '100%',
    padding: '14px',
    border: '1.5px solid #e2e8f0',
    borderRadius: '14px',
    fontSize: '14px',
    fontFamily: 'inherit',
    marginBottom: '16px',
    resize: 'vertical'
  },
  textareaSmall: {
    width: '100%',
    padding: '12px',
    border: '1.5px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '14px',
    fontFamily: 'inherit',
    marginBottom: '12px',
    resize: 'vertical'
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '1.5px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '14px',
    marginBottom: '12px',
    outline: 'none'
  },
  aiButton: {
    width: '100%',
    padding: '12px',
    background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px'
  },
  secondaryButton: {
    width: '100%',
    padding: '10px',
    background: '#f1f5f9',
    color: '#6366f1',
    border: '1.5px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '14px',
    fontWeight: '500',
    cursor: 'pointer',
    marginBottom: '16px'
  },
  continueButton: {
    width: '100%',
    padding: '16px',
    background: 'linear-gradient(135deg, #0f172a, #1e293b)',
    color: 'white',
    border: 'none',
    borderRadius: '16px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s'
  },
  aiResult: {
    marginTop: '20px',
    paddingTop: '20px',
    borderTop: '1px solid #e2e8f0'
  },
  resultBadge: {
    display: 'inline-block',
    background: '#f1f5f9',
    padding: '4px 12px',
    borderRadius: '100px',
    fontSize: '12px',
    color: '#6366f1',
    marginBottom: '12px'
  },
  experienceCard: {
    background: '#f8fafc',
    padding: '16px',
    borderRadius: '16px'
  },
  experienceTitle: {
    fontSize: '16px',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '4px'
  },
  experienceCompany: {
    fontSize: '13px',
    color: '#64748b',
    marginBottom: '12px'
  },
  responsibilitiesList: {
    marginLeft: '20px',
    color: '#475569',
    fontSize: '13px',
    lineHeight: '1.6'
  },
  projectsList: {
    marginTop: '16px'
  },
  sectionTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: '12px'
  },
  projectItem: {
    background: '#f8fafc',
    padding: '14px',
    borderRadius: '12px',
    marginBottom: '10px'
  },
  projectTitle: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#6366f1',
    marginBottom: '6px'
  },
  projectDesc: {
    fontSize: '12px',
    color: '#475569',
    marginBottom: '8px'
  },
  projectTech: {
    display: 'inline-block',
    background: '#e2e8f0',
    padding: '4px 10px',
    borderRadius: '100px',
    fontSize: '11px',
    color: '#334155'
  },
  spinner: {
    width: '16px',
    height: '16px',
    border: '2px solid rgba(255,255,255,0.3)',
    borderTopColor: 'white',
    borderRadius: '50%',
    animation: 'spin 0.6s linear infinite',
    display: 'inline-block'
  }
};

export default AIProfileBuilder;