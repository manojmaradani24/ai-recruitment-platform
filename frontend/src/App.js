import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Onboarding from './pages/Onboarding';
import AIProfileBuilder from './pages/AIProfileBuilder';
import SkillsInput from './pages/SkillsInput';
import ProfilePreview from './pages/ProfilePreview';
import RecruiterDashboard from './pages/RecruiterDashboard';
import CandidateProfile from './pages/CandidateProfile';
import ShortlistScreen from './pages/ShortlistScreen';
import SubmissionConfirmation from './pages/SubmissionConfirmation';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/onboarding" element={<Onboarding />} />
        <Route path="/ai-builder" element={<AIProfileBuilder />} />
        <Route path="/skills" element={<SkillsInput />} />
        <Route path="/preview" element={<ProfilePreview />} />
        <Route path="/recruiter" element={<RecruiterDashboard />} />
        <Route path="/candidate/:id" element={<CandidateProfile />} />
        <Route path="/shortlist" element={<ShortlistScreen />} />
        <Route path="/submission-confirmation" element={<SubmissionConfirmation />} />
      </Routes>
    </Router>
  );
}

export default App;