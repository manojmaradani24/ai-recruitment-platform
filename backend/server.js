const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/ai_recruitment';
const JWT_SECRET = process.env.JWT_SECRET;
const PORT = process.env.PORT || 5000;

console.log('MongoDB URI:', MONGODB_URI);
console.log('JWT_SECRET loaded:', JWT_SECRET ? 'Yes ✓' : 'No ✗');

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('MongoDB connected successfully'))
.catch(err => console.log('MongoDB connection error:', err));

const candidateSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: String,
  location: String,
  yearsOfExperience: Number,
  targetRole: String,
  workExperience: {
    title: String,
    company: String,
    duration: String,
    responsibilities: [String]
  },
  projects: [{
    title: String,
    description: String,
    technologies: String
  }],
  skills: [String],
  profileComplete: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const recruiterSchema = new mongoose.Schema({
  fullName: String,
  email: { type: String, required: true, unique: true },
  company: String,
  createdAt: { type: Date, default: Date.now }
});

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  userType: { type: String, enum: ['candidate', 'recruiter'], required: true },
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: 'Candidate' },
  recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: 'Recruiter' }
});

const Candidate = mongoose.model('Candidate', candidateSchema);
const Recruiter = mongoose.model('Recruiter', recruiterSchema);
const User = mongoose.model('User', userSchema);

const initDemoUser = async () => {
  try {
    const existingUser = await User.findOne({ email: 'hire-me@anshumat.org' });
    if (!existingUser) {
      const hashedPassword = await bcrypt.hash('HireMe@2025!', 10);
      
      const demoCandidate = new Candidate({
        fullName: 'John Demo Candidate',
        email: 'hire-me@anshumat.org',
        phone: '+1 234 567 8900',
        location: 'San Francisco, CA',
        yearsOfExperience: 2,
        targetRole: 'Full Stack Developer',
        workExperience: {
          title: 'Frontend Developer',
          company: 'Tech Solutions Inc.',
          duration: '2 years',
          responsibilities: [
            'Developed responsive web applications using React.js',
            'Collaborated with backend team on API integration',
            'Implemented state management using Redux',
            'Optimized application performance achieving 95% Lighthouse score'
          ]
        },
        projects: [
          {
            title: 'E-Commerce Platform',
            description: 'Built a full-featured e-commerce platform with product listing, cart, and checkout functionality',
            technologies: 'React, Node.js, MongoDB, Stripe'
          },
          {
            title: 'Task Management App',
            description: 'Created a collaborative task management application with real-time updates',
            technologies: 'React, Socket.io, Express, MongoDB'
          }
        ],
        skills: ['React.js', 'Node.js', 'JavaScript', 'MongoDB', 'Express.js', 'Git'],
        profileComplete: 100
      });
      
      const savedCandidate = await demoCandidate.save();
      
      const demoUser = new User({
        email: 'hire-me@anshumat.org',
        password: hashedPassword,
        userType: 'candidate',
        candidateId: savedCandidate._id
      });
      
      await demoUser.save();
      console.log('Demo user created successfully');
    } else {
      console.log('Demo user already exists');
    }
  } catch (error) {
    console.log('Demo user creation error:', error);
  }
};

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password, userType } = req.body;
    
    const user = await User.findOne({ email });
    
    if (!user) {
      return res.status(401).json({ error: 'User not found' });
    }
    
    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Invalid password' });
    }
    
    if (user.userType !== userType) {
      return res.status(401).json({ error: 'Invalid user type' });
    }
    
    let profileData = null;
    if (user.userType === 'candidate' && user.candidateId) {
      profileData = await Candidate.findById(user.candidateId);
    } else if (user.userType === 'recruiter' && user.recruiterId) {
      profileData = await Recruiter.findById(user.recruiterId);
    }
    
    const token = jwt.sign(
      { userId: user._id, email: user.email, userType: user.userType },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        userType: user.userType,
        profile: profileData
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/auth/register', async (req, res) => {
  try {
    const { email, password, userType, profileData } = req.body;
    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: 'User already exists' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    
    let candidateId = null;
    let recruiterId = null;
    
    if (userType === 'candidate') {
      const candidate = new Candidate(profileData);
      const savedCandidate = await candidate.save();
      candidateId = savedCandidate._id;
    } else {
      const recruiter = new Recruiter(profileData);
      const savedRecruiter = await recruiter.save();
      recruiterId = savedRecruiter._id;
    }
    
    const user = new User({
      email,
      password: hashedPassword,
      userType,
      candidateId,
      recruiterId
    });
    
    await user.save();
    
    const token = jwt.sign(
      { userId: user._id, email: user.email, userType: user.userType },
      JWT_SECRET,
      { expiresIn: '7d' }
    );
    
    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        userType: user.userType
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/candidates', async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ createdAt: -1 });
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/candidates/:id', async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ error: 'Candidate not found' });
    }
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/candidates', async (req, res) => {
  try {
    const candidate = new Candidate(req.body);
    await candidate.save();
    res.status(201).json(candidate);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.put('/api/candidates/:id', async (req, res) => {
  try {
    const candidate = await Candidate.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );
    res.json(candidate);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.delete('/api/candidates/:id', async (req, res) => {
  try {
    await Candidate.findByIdAndDelete(req.params.id);
    res.json({ message: 'Candidate deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/ai/analyze-experience', (req, res) => {
  const { experienceText } = req.body;
  
  const text = experienceText.toLowerCase();
  let structured = {
    title: "",
    company: "",
    duration: "",
    responsibilities: []
  };
  
  if (text.includes('react') || text.includes('frontend')) {
    structured.title = "Frontend Developer";
  } else if (text.includes('node') || text.includes('backend')) {
    structured.title = "Backend Developer";
  } else if (text.includes('full stack') || (text.includes('react') && text.includes('node'))) {
    structured.title = "Full Stack Developer";
  } else {
    structured.title = "Software Developer";
  }
  
  const sentences = experienceText.split(/[.!?]+/);
  structured.responsibilities = sentences
    .filter(s => s.trim().length > 15 && s.trim().length < 100)
    .slice(0, 3)
    .map(s => s.trim());
  
  if (structured.responsibilities.length === 0) {
    structured.responsibilities = [
      "Developed and maintained web applications",
      "Collaborated with cross-functional teams",
      "Implemented responsive and user-friendly interfaces"
    ];
  }
  
  const summary = `Experienced ${structured.title} with expertise in ${experienceText.split(' ').slice(0, 15).join(' ')}...`;
  
  res.json({
    success: true,
    structured,
    summary
  });
});

app.post('/api/ai/skill-suggestions', (req, res) => {
  const { role } = req.body;
  
  const skillSuggestions = {
    'Frontend Developer': ['React.js', 'JavaScript', 'CSS3', 'HTML5', 'TypeScript', 'Next.js', 'Tailwind CSS'],
    'Backend Developer': ['Node.js', 'Python', 'Java', 'SQL', 'MongoDB', 'REST APIs', 'Docker'],
    'Full Stack Developer': ['React.js', 'Node.js', 'JavaScript', 'MongoDB', 'Express.js', 'Git', 'REST APIs'],
    'Data Scientist': ['Python', 'Machine Learning', 'Pandas', 'NumPy', 'SQL', 'TensorFlow', 'Data Visualization'],
    'UI/UX Designer': ['Figma', 'Adobe XD', 'User Research', 'Prototyping', 'Wireframing', 'Sketch'],
    'DevOps Engineer': ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'Linux', 'CI/CD', 'Terraform']
  };
  
  const suggestions = skillSuggestions[role] || ['JavaScript', 'HTML/CSS', 'Git', 'Problem Solving', 'Communication'];
  
  res.json({
    success: true,
    suggestions
  });
});

app.get('/api/recruiters', async (req, res) => {
  try {
    const recruiters = await Recruiter.find();
    res.json(recruiters);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/dashboard/stats', async (req, res) => {
  try {
    const totalCandidates = await Candidate.countDocuments();
    const averageSkills = await Candidate.aggregate([
      { $project: { skillCount: { $size: "$skills" } } },
      { $group: { _id: null, avg: { $avg: "$skillCount" } } }
    ]);
    
    const topRoles = await Candidate.aggregate([
      { $group: { _id: "$targetRole", count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);
    
    res.json({
      totalCandidates,
      averageSkills: averageSkills[0]?.avg || 0,
      topRoles
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/', (req, res) => {
  res.json({ 
    message: 'AI Recruitment Platform API',
    version: '1.0.0',
    status: 'running',
    endpoints: [
      'POST /api/auth/login',
      'POST /api/auth/register',
      'GET /api/candidates',
      'GET /api/candidates/:id',
      'POST /api/candidates',
      'PUT /api/candidates/:id',
      'DELETE /api/candidates/:id',
      'POST /api/ai/analyze-experience',
      'POST /api/ai/skill-suggestions',
      'GET /api/recruiters',
      'GET /api/dashboard/stats'
    ]
  });
});

initDemoUser().then(() => {
  app.listen(PORT, () => {
    console.log(`\n=================================`);
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 MongoDB: ${MONGODB_URI}`);
    console.log(`🔐 JWT Secret: ${JWT_SECRET ? 'Loaded ✓' : 'Missing ✗'}`);
    console.log(`👤 Demo credentials: hire-me@anshumat.org / HireMe@2025!`);
    console.log(`=================================\n`);
  });
});