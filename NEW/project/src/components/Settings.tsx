import { useState } from 'react';
import { Save, RotateCcw, Bell, Shield, Cpu, Database, Wifi, AlertCircle } from 'lucide-react';

export default function Settings() {
  const [settings, setSettings] = useState({
    // AI Settings
    aiOptimization: true,
    predictionHorizon: 15,
    learningRate: 0.75,
    confidenceThreshold: 85,
    
    // System Settings
    dataRetention: 30,
    updateFrequency: 5,
    autoBackup: true,
    emergencyMode: false,
    
    // Notification Settings
    emailAlerts: true,
    smsAlerts: false,
    pushNotifications: true,
    alertThreshold: 70,
    
    // Display Settings
    theme: 'light',
    language: 'en',
    timezone: 'IST',
    refreshRate: 1000
  });

  const handleSettingChange = (key: string, value: any) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    console.log('Saving settings:', settings);
    // Implement save functionality
  };

  const handleReset = () => {
    // Reset to default values
    console.log('Resetting to defaults');
  };

  return (
    <div className="p-6 space-y-6">
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">System Settings</h3>
            <p className="text-sm text-gray-600">Configure AI parameters and system preferences</p>
          </div>
          <div className="flex space-x-2">
            <button
              onClick={handleReset}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Reset</span>
            </button>
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* AI Configuration */}
          <div className="bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Cpu className="w-5 h-5 text-blue-600" />
              <h4 className="font-medium text-gray-900">AI Configuration</h4>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="font-medium text-gray-900">AI Optimization</label>
                  <p className="text-sm text-gray-600">Enable intelligent traffic flow optimization</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.aiOptimization}
                    onChange={(e) => handleSettingChange('aiOptimization', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div>
                <label className="block font-medium text-gray-900 mb-2">
                  Prediction Horizon: {settings.predictionHorizon} minutes
                </label>
                <input
                  type="range"
                  min="5"
                  max="60"
                  value={settings.predictionHorizon}
                  onChange={(e) => handleSettingChange('predictionHorizon', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>5 min</span>
                  <span>60 min</span>
                </div>
              </div>

              <div>
                <label className="block font-medium text-gray-900 mb-2">
                  Learning Rate: {settings.learningRate}
                </label>
                <input
                  type="range"
                  min="0.1"
                  max="1"
                  step="0.05"
                  value={settings.learningRate}
                  onChange={(e) => handleSettingChange('learningRate', parseFloat(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Conservative</span>
                  <span>Aggressive</span>
                </div>
              </div>

              <div>
                <label className="block font-medium text-gray-900 mb-2">
                  Confidence Threshold: {settings.confidenceThreshold}%
                </label>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={settings.confidenceThreshold}
                  onChange={(e) => handleSettingChange('confidenceThreshold', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>50%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </div>

          {/* System Configuration */}
          <div className="bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Database className="w-5 h-5 text-green-600" />
              <h4 className="font-medium text-gray-900">System Configuration</h4>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block font-medium text-gray-900 mb-2">Data Retention (days)</label>
                <select
                  value={settings.dataRetention}
                  onChange={(e) => handleSettingChange('dataRetention', parseInt(e.target.value))}
                  className="w-full p-2 bg-white/50 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value={7}>7 days</option>
                  <option value={30}>30 days</option>
                  <option value={90}>90 days</option>
                  <option value={365}>1 year</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-gray-900 mb-2">
                  Update Frequency: {settings.updateFrequency} seconds
                </label>
                <input
                  type="range"
                  min="1"
                  max="30"
                  value={settings.updateFrequency}
                  onChange={(e) => handleSettingChange('updateFrequency', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Real-time</span>
                  <span>30 sec</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="font-medium text-gray-900">Auto Backup</label>
                  <p className="text-sm text-gray-600">Automatic system backups</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.autoBackup}
                    onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-green-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg border-l-4 border-red-500">
                <div className="flex items-center space-x-2">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  <div>
                    <label className="font-medium text-red-900">Emergency Mode</label>
                    <p className="text-sm text-red-700">Override all automated controls</p>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.emergencyMode}
                    onChange={(e) => handleSettingChange('emergencyMode', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-red-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Bell className="w-5 h-5 text-purple-600" />
              <h4 className="font-medium text-gray-900">Notifications</h4>
            </div>

            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <label className="font-medium text-gray-900">Email Alerts</label>
                  <p className="text-sm text-gray-600">Receive alerts via email</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.emailAlerts}
                    onChange={(e) => handleSettingChange('emailAlerts', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="font-medium text-gray-900">SMS Alerts</label>
                  <p className="text-sm text-gray-600">Receive critical alerts via SMS</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.smsAlerts}
                    onChange={(e) => handleSettingChange('smsAlerts', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <label className="font-medium text-gray-900">Push Notifications</label>
                  <p className="text-sm text-gray-600">Browser push notifications</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={settings.pushNotifications}
                    onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
                </label>
              </div>

              <div>
                <label className="block font-medium text-gray-900 mb-2">
                  Alert Threshold: {settings.alertThreshold}%
                </label>
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={settings.alertThreshold}
                  onChange={(e) => handleSettingChange('alertThreshold', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Low</span>
                  <span>Critical Only</span>
                </div>
              </div>
            </div>
          </div>

          {/* Display Settings */}
          <div className="bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl p-6">
            <div className="flex items-center space-x-2 mb-4">
              <Wifi className="w-5 h-5 text-indigo-600" />
              <h4 className="font-medium text-gray-900">Display & Interface</h4>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block font-medium text-gray-900 mb-2">Theme</label>
                <select
                  value={settings.theme}
                  onChange={(e) => handleSettingChange('theme', e.target.value)}
                  className="w-full p-2 bg-white/50 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-gray-900 mb-2">Language</label>
                <select
                  value={settings.language}
                  onChange={(e) => handleSettingChange('language', e.target.value)}
                  className="w-full p-2 bg-white/50 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-gray-900 mb-2">Timezone</label>
                <select
                  value={settings.timezone}
                  onChange={(e) => handleSettingChange('timezone', e.target.value)}
                  className="w-full p-2 bg-white/50 border border-white/60 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="IST">India Standard Time (IST, UTC+5:30)</option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-gray-900 mb-2">
                  Refresh Rate: {settings.refreshRate}ms
                </label>
                <input
                  type="range"
                  min="500"
                  max="5000"
                  step="250"
                  value={settings.refreshRate}
                  onChange={(e) => handleSettingChange('refreshRate', parseInt(e.target.value))}
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>0.5s</span>
                  <span>5s</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-6 p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg">
          <div className="flex items-center space-x-2">
            <Shield className="w-5 h-5 text-yellow-600" />
            <div>
              <h5 className="font-medium text-yellow-900">Security Notice</h5>
              <p className="text-sm text-yellow-700 mt-1">
                Changes to AI parameters and system settings may affect traffic control performance. 
                Please review all modifications carefully before applying.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}