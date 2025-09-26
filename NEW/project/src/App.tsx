import { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import TrafficMap from './components/TrafficMap';
import SignalControl from './components/SignalControl';
import CameraFeeds from './components/CameraFeeds';
import Analytics from './components/Analytics';
import Reports from './components/Reports';
import Settings from './components/Settings';
import Login from './components/Login.tsx';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = () => {
    // In a real app, verify credentials with a backend.
    // Here we just set authenticated state.
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'map':
        return <TrafficMap />;
      case 'signals':
        return <SignalControl />;
      case 'cameras':
        return <CameraFeeds />;
      case 'analytics':
        return <Analytics />;
      case 'reports':
        return <Reports />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100 flex items-center justify-center p-4">
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-100">
      <Header activeTab={activeTab} onTabChange={setActiveTab} onLogout={handleLogout} />
      <main className="transition-all duration-300 ease-in-out">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;