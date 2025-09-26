import { useState } from 'react';
import { BarChart3, TrendingUp, Clock, Users, Download } from 'lucide-react';

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('24h');

  const timeRanges = [
    { value: '1h', label: 'Last Hour' },
    { value: '24h', label: 'Last 24 Hours' },
    { value: '7d', label: 'Last 7 Days' },
    { value: '30d', label: 'Last 30 Days' }
  ];

  const trafficData = {
    hourly: [
      { time: '00:00', volume: 120, prediction: 130 },
      { time: '01:00', volume: 80, prediction: 85 },
      { time: '02:00', volume: 60, prediction: 65 },
      { time: '03:00', volume: 45, prediction: 50 },
      { time: '04:00', volume: 55, prediction: 60 },
      { time: '05:00', volume: 90, prediction: 95 },
      { time: '06:00', volume: 180, prediction: 175 },
      { time: '07:00', volume: 320, prediction: 310 },
      { time: '08:00', volume: 450, prediction: 440 },
      { time: '09:00', volume: 380, prediction: 385 },
      { time: '10:00', volume: 280, prediction: 285 },
      { time: '11:00', volume: 240, prediction: 245 }
    ]
  };

  const kpis = [
    {
      title: 'Traffic Efficiency',
      value: '89.2%',
      change: '+5.3%',
      trend: 'up',
      icon: TrendingUp
    },
    {
      title: 'Average Speed',
      value: '34.8 mph',
      change: '+2.1 mph',
      trend: 'up',
      icon: BarChart3
    },
    {
      title: 'Wait Time',
      value: '1.4 min',
      change: '-0.3 min',
      trend: 'down',
      icon: Clock
    },
    {
      title: 'Peak Volume',
      value: '18,450',
      change: '+1,205',
      trend: 'up',
      icon: Users
    }
  ];

  const handleExport = () => {
    // Build CSV for the currently visible time range (using hourly sample)
    const rows = [['time', 'current_volume', 'predicted_volume']];
    trafficData.hourly.forEach((d) => {
      rows.push([d.time, String(d.volume), String(d.prediction)]);
    });
    const csv = rows.map(r => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `analytics_${timeRange}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header with Controls */}
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Traffic Analytics</h3>
            <p className="text-sm text-gray-600">AI-powered insights and predictions</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex bg-white/30 rounded-lg p-1">
              {timeRanges.map((range) => (
                <button
                  key={range.value}
                  onClick={() => setTimeRange(range.value)}
                  className={`px-3 py-1.5 text-sm font-medium rounded-md transition-all ${
                    timeRange === range.value
                      ? 'bg-blue-500 text-white shadow-lg'
                      : 'text-gray-700 hover:bg-white/20'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
            <button onClick={handleExport} className="flex items-center space-x-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, index) => {
          const Icon = kpi.icon;
          return (
            <div key={index} className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6 hover:bg-white/25 transition-all duration-200 hover:scale-105">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-blue-500/20 text-blue-600 border border-blue-200/50 rounded-xl">
                  <Icon className="w-6 h-6" />
                </div>
                <div className={`flex items-center space-x-1 text-sm font-medium ${
                  kpi.trend === 'up' ? 'text-emerald-600' : 'text-red-500'
                }`}>
                  <TrendingUp className={`w-4 h-4 ${kpi.trend === 'down' ? 'rotate-180' : ''}`} />
                  <span>{kpi.change}</span>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-gray-900">{kpi.value}</h3>
                <p className="text-gray-600 text-sm mt-1">{kpi.title}</p>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Advanced Analytics Dashboard */}
        <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Advanced Analytics</h3>
              <p className="text-sm text-gray-600">Comprehensive traffic insights & predictions</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-3 h-3 bg-blue-500 rounded"></div>
                <span>Current</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-3 h-3 bg-purple-500 rounded"></div>
                <span>Predicted</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <div className="w-3 h-3 bg-green-500 rounded"></div>
                <span>Optimized</span>
              </div>
            </div>
          </div>
          
          {/* Multi-Chart Analytics */}
          <div className="space-y-6">
            {/* Main Flow Chart */}
            <div className="h-48 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-4">
              <AnalyticsChart data={trafficData.hourly} />
            </div>
            
            {/* Performance Metrics */}
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center p-3 bg-white/30 rounded-lg">
                <div className="text-lg font-bold text-blue-600">89.2%</div>
                <div className="text-xs text-gray-600">Flow Efficiency</div>
              </div>
              <div className="text-center p-3 bg-white/30 rounded-lg">
                <div className="text-lg font-bold text-green-600">+12.5%</div>
                <div className="text-xs text-gray-600">Improvement</div>
              </div>
              <div className="text-center p-3 bg-white/30 rounded-lg">
                <div className="text-lg font-bold text-purple-600">94.7%</div>
                <div className="text-xs text-gray-600">AI Accuracy</div>
              </div>
            </div>
            
            {/* Insights Panel */}
            <div className="bg-white/30 rounded-lg p-4">
              <h4 className="font-medium text-gray-900 mb-3">Key Insights</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Peak hours show 15% better flow than predicted</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>AI optimization reduced wait times by 23%</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Route efficiency improved across all major corridors</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Route Analysis */}
        <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Route Performance</h3>
              <p className="text-sm text-gray-600">Top congestion points</p>
            </div>
          </div>
          <div className="space-y-4">
            {[
              { route: 'Highway 101 & Oak St', congestion: 85, vehicles: 450, color: 'bg-red-500' },
              { route: 'Main St & 1st Ave', congestion: 65, vehicles: 320, color: 'bg-yellow-500' },
              { route: 'Park Ave & 3rd St', congestion: 45, vehicles: 280, color: 'bg-green-500' },
              { route: 'Downtown & Market', congestion: 35, vehicles: 210, color: 'bg-green-500' },
              { route: 'School Zone - Elm St', congestion: 25, vehicles: 180, color: 'bg-green-500' }
            ].map((route, index) => (
              <div key={index} className="p-4 bg-white/30 rounded-xl hover:bg-white/40 transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-gray-900">{route.route}</span>
                  <span className="text-sm text-gray-600">{route.vehicles} vehicles</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="flex-1 bg-gray-200 rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${route.color} transition-all duration-300`}
                      style={{ width: `${route.congestion}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-gray-700">{route.congestion}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Prediction Model Performance */}
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">AI Model Performance</h3>
            <p className="text-sm text-gray-600">Prediction accuracy and insights</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-4 bg-white/30 rounded-xl">
            <div className="text-3xl font-bold text-blue-600 mb-2">94.7%</div>
            <div className="text-sm text-gray-600">Prediction Accuracy</div>
            <div className="text-xs text-green-600 mt-1">+2.3% from last week</div>
          </div>
          <div className="text-center p-4 bg-white/30 rounded-xl">
            <div className="text-3xl font-bold text-purple-600 mb-2">15min</div>
            <div className="text-sm text-gray-600">Forecast Horizon</div>
            <div className="text-xs text-blue-600 mt-1">Real-time updates</div>
          </div>
          <div className="text-center p-4 bg-white/30 rounded-xl">
            <div className="text-3xl font-bold text-emerald-600 mb-2">1.2s</div>
            <div className="text-sm text-gray-600">Response Time</div>
            <div className="text-xs text-emerald-600 mt-1">Optimized performance</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AnalyticsChart({ data }: { data: Array<{ time: string; volume: number; prediction: number }> }) {
  const maxVolume = Math.max(...data.map(d => Math.max(d.volume, d.prediction)));
  const width = 600;
  const height = 180;
  const pad = 20;
  
  const x = (i: number) => pad + (i * (width - pad * 2)) / (data.length - 1);
  const y = (v: number) => height - pad - (v / maxVolume) * (height - pad * 2);

  const path = (key: 'volume' | 'prediction') =>
    data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y(d[key])}`).join(' ');

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full">
      <defs>
        <linearGradient id="analyticsG1" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="analyticsG2" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="analyticsG3" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
        </linearGradient>
      </defs>
      
      {/* Background */}
      <rect x={pad} y={pad} width={width - pad * 2} height={height - pad * 2} fill="#ffffff" rx="8" />
      
      {/* Grid lines */}
      {[0,1,2,3,4].map(i => (
        <line key={i} x1={pad} x2={width - pad} y1={pad + i * (height - pad * 2) / 4} y2={pad + i * (height - pad * 2) / 4} stroke="#e5e7eb" strokeWidth="0.5" />
      ))}
      
      {/* Optimized line (between current and predicted) */}
      <path d={data.map((d, i) => `${i === 0 ? 'M' : 'L'} ${x(i)} ${y((d.volume + d.prediction) / 2)}`).join(' ')} fill="none" stroke="#10b981" strokeWidth="2" strokeDasharray="2 2" />
      
      {/* Predicted line */}
      <path d={path('prediction')} fill="none" stroke="#a855f7" strokeWidth="2" strokeDasharray="4 4" />
      <path d={`${path('prediction')} L ${width - pad} ${height - pad} L ${pad} ${height - pad} Z`} fill="url(#analyticsG2)" opacity="0.2" />
      
      {/* Current line */}
      <path d={path('volume')} fill="none" stroke="#3b82f6" strokeWidth="3" />
      <path d={`${path('volume')} L ${width - pad} ${height - pad} L ${pad} ${height - pad} Z`} fill="url(#analyticsG1)" opacity="0.3" />
      
      {/* Data points */}
      {data.map((d, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(d.volume)} r="3" fill="#3b82f6" />
          <circle cx={x(i)} cy={y(d.prediction)} r="2" fill="#a855f7" />
        </g>
      ))}
    </svg>
  );
}