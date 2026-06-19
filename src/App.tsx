import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import MultimodalDetection from './pages/MultimodalDetection';
import EmotionDetection from './pages/EmotionDetection';
import VoiceDetection from './pages/VoiceDetection';
import FacialDetection from './pages/FacialDetection';
import VideoDetection from './pages/VideoDetection';
import CauseDetection from './pages/CauseDetection';
import RiskAssessment from './pages/RiskAssessment';
import EmotionTimeline from './pages/EmotionTimeline';
import Recommendations from './pages/Recommendations';
import AIInsights from './pages/AIInsights';
import Reports from './pages/Reports';
import RecentAnalyses from './pages/RecentAnalyses';
import EmailCenter from './pages/EmailCenter';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Signup from './pages/Signup';
import MentalHealthAssessment from './pages/MentalHealthAssessment';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route element={<Layout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/multimodal" element={<MultimodalDetection />} />
              <Route path="/emotion-detection" element={<EmotionDetection />} />
              <Route path="/voice-detection" element={<VoiceDetection />} />
              <Route path="/facial-detection" element={<FacialDetection />} />
              <Route path="/video-detection" element={<VideoDetection />} />
              <Route path="/cause-detection" element={<CauseDetection />} />
              <Route path="/risk-assessment" element={<RiskAssessment />} />
              <Route path="/timeline" element={<EmotionTimeline />} />
              <Route path="/recommendations" element={<Recommendations />} />
              <Route path="/ai-insights" element={<AIInsights />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/recent-analyses" element={<RecentAnalyses />} />
              <Route path="/email-center" element={<EmailCenter />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/assessment" element={<MentalHealthAssessment />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}
