import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
// Icons temporarily replaced with text due to TypeScript compatibility issues
import PWAInstallButton from './components/PWAInstallButton';
import './App.css';

// Pages
const Home = () => (
  <div className="p-4">
    <h1 className="text-2xl font-bold mb-4">Welcome to Survey PWA</h1>
    <p className="mb-4">Create, take, and analyze surveys on the go!</p>
    <Link
      to="/new-survey"
      className="bg-blue-600 text-white px-4 py-2 rounded-md flex items-center justify-center"
    >
      <span className="mr-2">+</span>
      Create New Survey
    </Link>
  </div>
);

const NewSurvey = () => (
  <div className="p-4">
    <h2 className="text-xl font-semibold mb-4">Create New Survey</h2>
    <div className="bg-white p-4 rounded-lg shadow">
      <p className="text-gray-600">Survey creation form will go here</p>
    </div>
  </div>
);

const Surveys = () => (
  <div className="p-4">
    <h2 className="text-xl font-semibold mb-4">My Surveys</h2>
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="font-medium">Customer Feedback</h3>
        <p className="text-sm text-gray-500">5 questions • 10 responses</p>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <h3 className="font-medium">Product Satisfaction</h3>
        <p className="text-sm text-gray-500">8 questions • 25 responses</p>
      </div>
    </div>
  </div>
);

const Profile = () => (
  <div className="p-4">
    <h2 className="text-xl font-semibold mb-4">Profile</h2>
    <div className="bg-white p-4 rounded-lg shadow">
      <p className="text-gray-600">User profile information will be displayed here</p>
    </div>
  </div>
);

const App: React.FC = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-gray-50">
        {/* Status Bar */}
        <div className="bg-blue-600 text-white text-center py-1 text-sm">
          {isOnline ? 'Online' : 'Offline - Working in offline mode'}
        </div>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto pb-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/new-survey" element={<NewSurvey />} />
            <Route path="/surveys" element={<Surveys />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 w-full bg-white border-t border-gray-200">
          <div className="flex justify-around items-center h-16">
            <Link to="/" className="flex flex-col items-center text-blue-600">
              <span className="text-xs">Home</span>
            </Link>
            <Link to="/surveys" className="flex flex-col items-center text-gray-500">
              <span className="text-xs">Surveys</span>
            </Link>
            <div className="relative -mt-8">
              <Link to="/new-survey" className="bg-blue-600 text-white p-3 rounded-full shadow-lg">
                <span className="text-xl">+</span>
              </Link>
            </div>
            <Link to="#" className="flex flex-col items-center text-gray-500">
              <span className="text-xs">Settings</span>
            </Link>
            <Link to="/profile" className="flex flex-col items-center text-gray-500">
              <span className="text-xs">Profile</span>
            </Link>
          </div>
        </nav>

        {/* PWA Install Button */}
        <PWAInstallButton />
      </div>
    </Router>
  );
};

export default App;
