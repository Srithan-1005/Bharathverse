import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; // Base Routing
import Home from './pages/Home';
import StateDetail from './pages/StateDetail';
import Login from './pages/Login';
import Register from './pages/Register';
import Contribute from './pages/Contribute';
import Quiz from './pages/Quiz';
import AdminDashboard from './pages/AdminDashboard';
import InteractiveMapPage from './pages/InteractiveMapPage';
import CategoryExplore from './pages/CategoryExplore';
import Profile from './pages/Profile';
import CulturalDNA from './pages/CulturalDNA';
import Games from './pages/Games';
import HiddenIndia from './pages/HiddenIndia';
import TravelPlanDetail from './pages/TravelPlanDetail';
import TimeTravel from './pages/TimeTravel';
import Simulation from './pages/Simulation';
import SoundMap from './pages/SoundMap';
import EmotionExplore from './pages/EmotionExplore';
import DistrictDetail from './pages/DistrictDetail';
import StateSectionDetail from './pages/StateSectionDetail';
import TopicDetail from './pages/TopicDetail';
import Notifications from './pages/Notifications';
import ProtectedRoute from './components/auth/ProtectedRoute';
import AIAgent from './components/ai/AIAgent';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/map" element={<InteractiveMapPage />} />
        <Route path="/explore/:categoryId" element={<CategoryExplore />} />
        <Route path="/explore/:categoryId/topic/:topicId" element={<TopicDetail />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/state/:stateId" element={<StateDetail />} />
        <Route path="/state/:stateId/:sectionId" element={<StateSectionDetail />} />
        <Route path="/district/:districtId" element={<DistrictDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dna" element={<CulturalDNA />} />
        <Route path="/play" element={<Games />} />
        <Route path="/hidden" element={<HiddenIndia />} />
        <Route path="/travel-plan" element={<TravelPlanDetail />} />
        <Route path="/time-travel" element={<TimeTravel />} />
        <Route path="/simulation" element={<Simulation />} />
        <Route path="/sound-map" element={<SoundMap />} />
        <Route path="/emotion-explore" element={<EmotionExplore />} />
        <Route path="/contribute" element={<ProtectedRoute><Contribute /></ProtectedRoute>} />
        <Route path="/quiz" element={<Quiz />} />
        <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute adminOnly><AdminDashboard /></ProtectedRoute>} />
      </Routes>
      <AIAgent />
    </Router>
  );
}

export default App;
