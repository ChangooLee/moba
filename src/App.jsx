import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import About from './pages/About';
import Activity from './pages/HowItWorks';
import Impact from './pages/Impact';
import Members from './pages/Join';
import MemberProfile from './pages/MemberProfile';
import News from './pages/News';
import Contact from './pages/Contact';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Education from './pages/Education';
import Youth from './pages/Youth';
import Report from './pages/Report';
import { memberTypes } from './components/ui/primitives';

const aliases = {
  '/how-it-works': '/activity',
  '/plan': '/activity',
  '/join': '/members',
  '/membership': '/members',
  '/join/business': '/members/business',
  '/schedule': '/news',
};

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/activity" element={<Activity />} />
          <Route path="/members" element={<Members />} />
          {memberTypes.map(type => (
            <Route
              key={type}
              path={'/members/' + type}
              element={<MemberProfile type={type} />}
            />
          ))}
          <Route path="/education" element={<Education />} />
          <Route path="/youth" element={<Youth />} />
          <Route path="/esg" element={<Report />} />
          <Route path="/impact" element={<Impact />} />
          <Route path="/news" element={<News />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          {Object.entries(aliases).map(([old, to]) => (
            <Route
              key={old}
              path={old}
              element={<Navigate to={to} replace />}
            />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
