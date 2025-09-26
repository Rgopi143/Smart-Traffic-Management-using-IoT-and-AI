import { Settings, User, Activity, Map, Camera, BarChart, FileText } from 'lucide-react';
import NotificationSystem from './NotificationSystem';

interface HeaderProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onLogout?: () => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, onTabChange, onLogout }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Activity },
    { id: 'map', label: 'Traffic Map', icon: Map },
    { id: 'signals', label: 'Signal Control', icon: Settings },
    { id: 'cameras', label: 'Camera Feeds', icon: Camera },
    { id: 'analytics', label: 'Analytics', icon: BarChart },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'settings', label: 'Settings', icon: Settings }
  ];

  return (
    <header className="bg-white/10 backdrop-blur-md border-b border-white/20 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">AI Traffic Control</h1>
              <p className="text-sm text-gray-600">Smart City Management System</p>
            </div>
          </div>
        </div>

        <nav className="flex items-center space-x-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/25'
                  : 'text-gray-700 hover:bg-white/20 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center space-x-2">
              {tab.icon && <tab.icon className="w-4 h-4" />}
              <span>{tab.label}</span>
            </div>
            </button>
          ))}
        </nav>

        <div className="flex items-center space-x-3">
          <NotificationSystem />
          <button
            className="flex items-center space-x-2 p-2 text-gray-600 hover:text-gray-900 hover:bg-white/20 rounded-lg transition-colors"
            onClick={onLogout}
            title={onLogout ? 'Logout' : 'User'}
          >
            <User className="w-5 h-5" />
            <span className="text-sm font-medium">{onLogout ? 'Logout' : 'Admin'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;