import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Users, Clock, AlertTriangle, CheckCircle, AlertCircle, Bell, X, Brain, Zap } from 'lucide-react';
import AIDataService, { AggregatedAIData } from '../services/AIDataService';

export default function Dashboard() {
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  const [notificationPermission, setNotificationPermission] = useState<NotificationPermission>('default');
  const [aiData, setAiData] = useState<AggregatedAIData | null>(null);
  const [aiService] = useState(() => AIDataService.getInstance());

  // Dynamic metrics based on AI data
  const metrics = aiData ? [
    {
      title: 'AI-Powered Efficiency',
      value: `${aiData.liveStatistics.trafficFlowEfficiency}%`,
      change: `+${aiData.liveStatistics.aiOptimizationScore}%`,
      trend: 'up',
      icon: Brain,
      color: 'emerald'
    },
    {
      title: 'Active Vehicles',
      value: aiData.totalVehicles.toLocaleString(),
      change: `+${Math.floor(aiData.totalVehicles * 0.05)}`,
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Predicted Wait Time',
      value: `${aiData.liveStatistics.predictedWaitTime} min`,
      change: `${aiData.liveStatistics.averageWaitTime - aiData.liveStatistics.predictedWaitTime > 0 ? '-' : '+'}${Math.abs(aiData.liveStatistics.averageWaitTime - aiData.liveStatistics.predictedWaitTime).toFixed(1)} min`,
      trend: aiData.liveStatistics.predictedWaitTime < aiData.liveStatistics.averageWaitTime ? 'down' : 'up',
      icon: Clock,
      color: 'purple'
    },
    {
      title: 'AI Optimization Score',
      value: `${aiData.liveStatistics.aiOptimizationScore}%`,
      change: `+${aiData.liveStatistics.timingPredictions.potentialImprovement}%`,
      trend: 'up',
      icon: Zap,
      color: 'emerald'
    }
  ] : [
    {
      title: 'Average Commute Reduction',
      value: '18.5%',
      change: '+2.3%',
      trend: 'up',
      icon: TrendingUp,
      color: 'emerald'
    },
    {
      title: 'Active Vehicles',
      value: '24,892',
      change: '+1,234',
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Average Wait Time',
      value: '1.2 min',
      change: '-0.4 min',
      trend: 'down',
      icon: Clock,
      color: 'purple'
    },
    {
      title: 'System Efficiency',
      value: '94.2%',
      change: '+1.8%',
      trend: 'up',
      icon: CheckCircle,
      color: 'emerald'
    }
  ];

  const alerts = [
    { id: 1, type: 'warning', message: 'Heavy congestion detected on Main St & 5th Ave', time: '2 min ago' },
    { id: 2, type: 'success', message: 'Traffic flow optimized on Highway 101', time: '5 min ago' },
    { id: 3, type: 'info', message: 'AI model updated with new traffic patterns', time: '10 min ago' },
    ...(emergencyMode ? [{ id: 4, type: 'warning', message: 'EMERGENCY MODE ACTIVE - All signals set to RED', time: 'Just now' }] : [])
  ];

  const handleEmergencyMode = () => {
    if (!emergencyMode) {
      setShowEmergencyModal(true);
    } else {
      setEmergencyMode(false);
    }
  };

  const confirmEmergencyMode = () => {
    setEmergencyMode(true);
    setShowEmergencyModal(false);
    // In a real app, this would send commands to all traffic signals
    console.log('Emergency mode activated - All signals set to RED');
    showNotification('Emergency Mode Activated', 'All traffic signals have been set to RED', 'warning');
  };

  // Subscribe to AI data updates
  useEffect(() => {
    const unsubscribe = aiService.subscribe((data) => {
      setAiData(data);
    });

    // Add some sample camera data for demonstration
    const sampleData = {
      totalVehicles: 1250,
      averageSpeed: 45,
      congestionLevel: 'medium' as const,
      trafficFlow: 180,
      incidentCount: 2,
      efficiency: 87,
      peakHours: [7, 8, 9, 17, 18, 19],
      vehicleTypes: { car: 800, truck: 200, bus: 150, motorcycle: 100 },
      environmentalImpact: { co2Reduction: 12.5, fuelSaved: 8.3 },
      safetyMetrics: { nearMisses: 1, violations: 3, responseTime: 2.5 },
      timestamp: new Date().toISOString(),
      cameraId: 'cam-001',
      cameraName: 'Main Street Intersection',
      predictedFlow: 0,
      predictedWaitTime: 0,
      predictedCongestion: 'low' as const,
      trafficTiming: {
        currentPhase: 1,
        predictedNextPhase: 2,
        optimalTiming: 45,
        currentWait: 0,
        predictedWait: 0
      },
      aiInsights: {
        recommendation: 'Optimize signal timing for better flow',
        confidence: 85,
        optimizationPotential: 15
      }
    };

    aiService.addCameraData(sampleData);

    return () => {
      unsubscribe();
    };
  }, [aiService]);

  // Request notification permission
  useEffect(() => {
    if ('Notification' in window) {
      setNotificationPermission(Notification.permission);
      if (Notification.permission === 'default') {
        Notification.requestPermission().then(setNotificationPermission);
      }
    }
  }, []);

  // Show browser notification
  const showNotification = (title: string, body: string, type: 'info' | 'warning' | 'success' = 'info') => {
    if ('Notification' in window && Notification.permission === 'granted') {
      const notification = new Notification(title, {
        body,
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        tag: 'traffic-dashboard',
        requireInteraction: type === 'warning'
      });
      
      notification.onclick = () => {
        window.focus();
        notification.close();
      };
    }
    
    // Add to in-app notifications
    const newNotification = {
      id: Date.now(),
      title,
      body,
      type,
      timestamp: new Date()
    };
    setNotifications(prev => [newNotification, ...prev.slice(0, 9)]); // Keep last 10
  };

  // Simulate real-time notifications
  useEffect(() => {
    const interval = setInterval(() => {
      const randomEvents = [
        { title: 'Traffic Flow Update', body: 'Peak hour traffic reduced by 12%', type: 'success' as const },
        { title: 'Signal Optimization', body: 'Main St intersection timing adjusted', type: 'info' as const },
        { title: 'Congestion Alert', body: 'Heavy traffic detected on Highway 101', type: 'warning' as const },
        { title: 'System Status', body: 'All cameras online and functioning', type: 'info' as const }
      ];
      
      if (Math.random() < 0.3) { // 30% chance every 10 seconds
        const event = randomEvents[Math.floor(Math.random() * randomEvents.length)];
        showNotification(event.title, event.body, event.type);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const dismissNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const clearAllNotifications = () => {
    setNotifications([]);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          const colorClasses = {
            emerald: 'bg-emerald-500/10 text-emerald-600 border-emerald-200',
            blue: 'bg-blue-500/10 text-blue-600 border-blue-200',
            purple: 'bg-purple-500/10 text-purple-600 border-purple-200'
          };

          return (
            <div key={index} className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 hover:bg-white/25 transition-all duration-200 hover:scale-105">
              <div className="flex items-center justify-between">
                <div className={`p-3 rounded-xl ${colorClasses[metric.color as keyof typeof colorClasses]}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className={`flex items-center space-x-1 text-sm ${
                  metric.trend === 'up' ? 'text-emerald-600' : 'text-red-500'
                }`}>
                  {metric.trend === 'up' ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span>{metric.change}</span>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold text-gray-900">{metric.value}</h3>
                <p className="text-gray-600 text-sm mt-1">{metric.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Traffic Flow Chart */}
        <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">Traffic Flow Trends</h3>
            <div className="flex space-x-2">
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-emerald-100 text-emerald-700">
                Real-time
              </span>
            </div>
          </div>
          <div className="h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4">
            <Chart aiData={aiData} />
          </div>
        </div>

        {/* System Status & Notifications */}
        <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">System Alerts</h3>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Bell className="w-5 h-5 text-gray-600" />
                {notifications.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs text-white flex items-center justify-center">
                    {notifications.length}
                  </span>
                )}
              </div>
              {notifications.length > 0 && (
                <button
                  onClick={clearAllNotifications}
                  className="text-xs text-gray-500 hover:text-gray-700"
                >
                  Clear All
                </button>
              )}
            </div>
          </div>
          
          <div className="space-y-4 max-h-80 overflow-y-auto">
            {/* Real-time Notifications */}
            {notifications.map((notification) => (
              <div key={notification.id} className="flex items-start space-x-3 p-3 bg-white/30 rounded-xl hover:bg-white/40 transition-colors">
                <div className={`p-1.5 rounded-full flex-shrink-0 ${
                  notification.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                  notification.type === 'success' ? 'bg-emerald-100 text-emerald-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  {notification.type === 'warning' ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : notification.type === 'success' ? (
                    <CheckCircle className="w-4 h-4" />
                  ) : (
                    <Bell className="w-4 h-4" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 font-medium">{notification.title}</p>
                  <p className="text-xs text-gray-600 mt-1">{notification.body}</p>
                  <p className="text-xs text-gray-500 mt-1">{notification.timestamp.toLocaleTimeString()}</p>
                </div>
                <button
                  onClick={() => dismissNotification(notification.id)}
                  className="p-1 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="w-3 h-3 text-gray-500" />
                </button>
              </div>
            ))}
            
            {/* System Alerts */}
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-start space-x-3 p-3 bg-white/30 rounded-xl hover:bg-white/40 transition-colors">
                <div className={`p-1.5 rounded-full flex-shrink-0 ${
                  alert.type === 'warning' ? 'bg-amber-100 text-amber-600' :
                  alert.type === 'success' ? 'bg-emerald-100 text-emerald-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  {alert.type === 'warning' ? (
                    <AlertTriangle className="w-4 h-4" />
                  ) : (
                    <CheckCircle className="w-4 h-4" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 font-medium">{alert.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Notification Permission Status */}
          {notificationPermission === 'default' && (
            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-blue-600" />
                <p className="text-sm text-blue-800">
                  Enable browser notifications for real-time traffic alerts
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* AI Insights and Timing Predictions */}
      {aiData && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-purple-100 rounded-full">
                  <Brain className="w-6 h-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">AI Insights</h3>
                  <p className="text-sm text-gray-600">Real-time recommendations</p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-purple-600">{aiData.liveStatistics.aiOptimizationScore}%</div>
                <div className="text-xs text-gray-600">Optimization Score</div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 bg-white/30 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">Current Recommendation</span>
                  <span className="text-sm text-gray-600">{aiData.cameraMetrics[0]?.aiInsights?.confidence || 85}% confidence</span>
                </div>
                <p className="text-sm text-gray-700">{aiData.cameraMetrics[0]?.aiInsights?.recommendation || 'Optimize signal timing for better flow'}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-white/30 rounded-lg">
                  <div className="text-lg font-bold text-blue-600">{aiData.liveStatistics.timingPredictions.optimalSignalTiming}s</div>
                  <div className="text-xs text-gray-600">Optimal Timing</div>
                </div>
                <div className="text-center p-3 bg-white/30 rounded-lg">
                  <div className="text-lg font-bold text-green-600">+{aiData.liveStatistics.timingPredictions.potentialImprovement}%</div>
                  <div className="text-xs text-gray-600">Improvement</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 rounded-full">
                  <Clock className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">Traffic Timing</h3>
                  <p className="text-sm text-gray-600">AI-powered predictions</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white/30 rounded-xl text-center">
                  <div className="text-2xl font-bold text-blue-600">{aiData.liveStatistics.averageWaitTime} min</div>
                  <div className="text-sm text-gray-600">Current Wait</div>
                </div>
                <div className="p-4 bg-white/30 rounded-xl text-center">
                  <div className="text-2xl font-bold text-purple-600">{aiData.liveStatistics.predictedWaitTime} min</div>
                  <div className="text-sm text-gray-600">Predicted Wait</div>
                </div>
              </div>
              
              <div className="p-4 bg-white/30 rounded-xl">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-medium text-gray-900">Flow Predictions</span>
                  <span className="text-sm text-gray-600">Next hour</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">15 min</span>
                    <span className="font-medium">{aiData.liveStatistics.realTimePredictions.next15Minutes} vehicles</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">30 min</span>
                    <span className="font-medium">{aiData.liveStatistics.realTimePredictions.next30Minutes} vehicles</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">1 hour</span>
                    <span className="font-medium">{aiData.liveStatistics.realTimePredictions.nextHour} vehicles</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { 
              label: emergencyMode ? 'Exit Emergency' : 'Emergency Mode', 
              color: emergencyMode ? 'bg-orange-500 hover:bg-orange-600' : 'bg-red-500 hover:bg-red-600',
              onClick: handleEmergencyMode
            },
            { label: 'Optimize Routes', color: 'bg-blue-500 hover:bg-blue-600', onClick: () => console.log('Optimize Routes') },
            { label: 'Generate Report', color: 'bg-purple-500 hover:bg-purple-600', onClick: () => console.log('Generate Report') },
            { label: 'System Maintenance', color: 'bg-gray-500 hover:bg-gray-600', onClick: () => console.log('System Maintenance') }
          ].map((action, index) => (
            <button
              key={index}
              onClick={action.onClick}
              className={`${action.color} text-white px-4 py-3 rounded-xl font-medium transition-all duration-200 hover:scale-105 hover:shadow-lg ${emergencyMode && index === 0 ? 'animate-pulse' : ''}`}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Emergency Mode Confirmation Modal */}
      {showEmergencyModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={() => setShowEmergencyModal(false)}>
          <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center space-x-3 mb-4">
              <div className="p-2 bg-red-100 rounded-full">
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Emergency Mode</h3>
                <p className="text-sm text-gray-600">Critical traffic control override</p>
              </div>
            </div>
            
            <div className="mb-6">
              <p className="text-gray-700 mb-3">
                This will immediately set ALL traffic signals to RED (rest stage) across the entire system.
              </p>
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <div className="flex items-start space-x-2">
                  <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                  <div className="text-sm text-red-800">
                    <strong>Warning:</strong> This action will halt all traffic flow and should only be used in genuine emergencies.
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex space-x-3">
              <button 
                onClick={() => setShowEmergencyModal(false)}
                className="flex-1 px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg font-medium transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={confirmEmergencyMode}
                className="flex-1 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors"
              >
                Activate Emergency Mode
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Chart({ aiData }: { aiData: AggregatedAIData | null }) {
  const data = aiData ? [
    { t: 0, cur: aiData.liveStatistics.realTimePredictions.next15Minutes, pred: aiData.liveStatistics.realTimePredictions.next15Minutes * 1.1 },
    { t: 1, cur: aiData.liveStatistics.realTimePredictions.next30Minutes, pred: aiData.liveStatistics.realTimePredictions.next30Minutes * 1.05 },
    { t: 2, cur: aiData.liveStatistics.realTimePredictions.nextHour, pred: aiData.liveStatistics.realTimePredictions.nextHour * 1.2 },
    { t: 3, cur: aiData.totalVehicles / 10, pred: aiData.totalVehicles / 8 },
    { t: 4, cur: aiData.liveStatistics.trafficFlowEfficiency, pred: aiData.liveStatistics.trafficFlowEfficiency * 1.1 },
    { t: 5, cur: aiData.liveStatistics.aiOptimizationScore, pred: aiData.liveStatistics.aiOptimizationScore * 1.15 },
    { t: 6, cur: aiData.systemEfficiency, pred: aiData.systemEfficiency * 1.05 },
  ] : [
    { t: 0, cur: 120, pred: 110 },
    { t: 1, cur: 180, pred: 170 },
    { t: 2, cur: 260, pred: 250 },
    { t: 3, cur: 340, pred: 330 },
    { t: 4, cur: 420, pred: 410 },
    { t: 5, cur: 380, pred: 390 },
    { t: 6, cur: 300, pred: 320 },
  ];
  const max = Math.max(...data.flatMap(d => [d.cur, d.pred])) * 1.1;
  const width = 600;
  const height = 220;
  const pad = 32;
  const x = (i: number) => pad + (i * (width - pad * 2)) / (data.length - 1);
  const y = (v: number) => height - pad - (v / max) * (height - pad * 2);

  const path = (key: 'cur' | 'pred') =>
    data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(d[key])}`).join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full">
      <defs>
        <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="g2" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
        </linearGradient>
      </defs>
      <rect x={pad} y={pad} width={width - pad * 2} height={height - pad * 2} fill="#ffffff" rx="12" />
      {/* grid */}
      {[0,1,2,3,4].map(i => (
        <line key={i} x1={pad} x2={width - pad} y1={pad + i * (height - pad * 2) / 4} y2={pad + i * (height - pad * 2) / 4} stroke="#e5e7eb" />
      ))}
      {/* predicted */}
      <path d={path('pred')} fill="none" stroke="#a855f7" strokeWidth={2} strokeDasharray="4 4" />
      <path d={`${path('pred')} L ${width - pad} ${height - pad} L ${pad} ${height - pad} Z`} fill="url(#g2)" opacity="0.3" />
      {/* current */}
      <path d={path('cur')} fill="none" stroke="#3b82f6" strokeWidth={3} />
      <path d={`${path('cur')} L ${width - pad} ${height - pad} L ${pad} ${height - pad} Z`} fill="url(#g1)" opacity="0.4" />
      {/* legend */}
      <g transform={`translate(${width - pad - 140}, ${pad + 10})`}>
        <g>
          <rect width="12" height="3" fill="#3b82f6" y="6" rx="2" />
          <text x="18" y="10" fontSize="12" fill="#374151">Current</text>
        </g>
        <g transform="translate(0, 18)">
          <rect width="12" height="3" fill="#a855f7" y="6" rx="2" />
          <text x="18" y="10" fontSize="12" fill="#374151">Predicted</text>
        </g>
      </g>
    </svg>
  );
}