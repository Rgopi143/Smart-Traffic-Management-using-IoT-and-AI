import { useState, useRef } from 'react';
import { Camera, Maximize2, Settings, Eye, AlertCircle } from 'lucide-react';
import VehicleDetection from './VehicleDetection';

export default function CameraFeeds() {
  const [selectedCamera, setSelectedCamera] = useState<number | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [showOnlyActive, setShowOnlyActive] = useState(false);
  const [showOverlays, setShowOverlays] = useState(true);
  const [highlightGrid, setHighlightGrid] = useState(false);
  const gridRef = useRef<HTMLDivElement | null>(null);

  const handleViewAll = () => {
    setSelectedCamera(null);
    setHighlightGrid(true);
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => setHighlightGrid(false), 1200);
  };

  const cameras = [
    {
      id: 1,
      name: 'Main St & 1st Ave',
      status: 'active',
      vehicles: 12,
      alerts: 0,
      quality: 'HD'
    },
    {
      id: 2,
      name: 'Highway 101 & Oak St',
      status: 'active',
      vehicles: 28,
      alerts: 1,
      quality: 'HD'
    },
    {
      id: 3,
      name: 'Park Ave & 3rd St',
      status: 'maintenance',
      vehicles: 0,
      alerts: 0,
      quality: 'Offline'
    },
    {
      id: 4,
      name: 'Downtown & Market',
      status: 'active',
      vehicles: 18,
      alerts: 0,
      quality: 'HD'
    },
    {
      id: 5,
      name: 'School Zone - Elm St',
      status: 'active',
      vehicles: 7,
      alerts: 2,
      quality: 'HD'
    },
    {
      id: 6,
      name: 'Shopping Center',
      status: 'active',
      vehicles: 34,
      alerts: 0,
      quality: '4K'
    }
  ];

  return (
    <div className="p-6">
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Live Camera Feeds</h3>
            <p className="text-sm text-gray-600">AI-powered vehicle detection and monitoring</p>
          </div>
          <div className="flex space-x-2">
            <button onClick={handleViewAll} className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors">
              View All
            </button>
            <button onClick={() => setShowSettings(true)} className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors">
              Settings
            </button>
          </div>
        </div>

        <div ref={gridRef} className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${highlightGrid ? 'ring-2 ring-blue-400 rounded-xl' : ''}`}>
          {/* AI Vehicle Detection Feed - First Position */}
          <VehicleDetection 
            cameraName="AI Detection - Main Intersection" 
            isActive={true} 
          />
          
          {/* Regular Camera Feeds */}
          {cameras
            .filter(c => (showOnlyActive ? c.status === 'active' : true))
            .slice(1) // Skip first camera since we replaced it with AI detection
            .map((camera) => (
            <div key={camera.id} className="bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl overflow-hidden">
              {/* Camera Header */}
              <div className="p-4 border-b border-white/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Camera className="w-5 h-5 text-gray-700" />
                    <span className="font-medium text-gray-900 text-sm">{camera.name}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <div className={`w-2 h-2 rounded-full ${
                      camera.status === 'active' ? 'bg-green-500 animate-pulse' : 
                      camera.status === 'maintenance' ? 'bg-yellow-500' : 'bg-red-500'
                    }`} />
                    <span className="text-xs text-gray-600">{camera.quality}</span>
                  </div>
                </div>
              </div>

              {/* Video Feed Area */}
              <div 
                className="relative bg-gray-900 aspect-video cursor-pointer group"
                onClick={() => setSelectedCamera(selectedCamera === camera.id ? null : camera.id)}
              >
                {camera.status === 'active' ? (
                  <>
                    {/* Simulated Video Background */}
                    <div className="w-full h-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-600 flex items-center justify-center">
                      <div className="text-center text-gray-300">
                        <Camera className="w-12 h-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">Live Feed - {camera.name}</p>
                        <div className="mt-2 flex justify-center space-x-1">
                          <div className="w-2 h-2 bg-red-500 rounded-full animate-ping"></div>
                          <span className="text-xs">RECORDING</span>
                        </div>
                      </div>
                    </div>

                    {/* AI Detection Overlays */}
                    {showOverlays && (
                      <div className="absolute inset-0">
                        {/* Vehicle Detection Boxes */}
                        {Array.from({ length: Math.min(camera.vehicles, 5) }, (_, i) => (
                          <div
                            key={i}
                            className="absolute border-2 border-green-400 bg-green-400/20 animate-pulse"
                            style={{
                              left: `${15 + i * 15}%`,
                              top: `${30 + i * 10}%`,
                              width: '60px',
                              height: '40px'
                            }}
                          >
                            <div className="bg-green-400 text-black text-xs px-1 py-0.5 font-medium">
                              Vehicle
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Expand Button */}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 bg-black/50 hover:bg-black/70 text-white rounded-md transition-colors">
                        <Maximize2 className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Stats Overlay */}
                    <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                      <div className="flex items-center space-x-2">
                        <Eye className="w-3 h-3" />
                        <span>{camera.vehicles} vehicles</span>
                        {camera.alerts > 0 && (
                          <div className="flex items-center space-x-1 text-red-400">
                            <AlertCircle className="w-3 h-3" />
                            <span>{camera.alerts}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                    <div className="text-center text-gray-400">
                      <Settings className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm">Camera Offline</p>
                      <p className="text-xs">Maintenance Required</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Camera Stats */}
              <div className="p-3 bg-white/20">
                <div className="flex justify-between text-xs text-gray-600">
                  <span>Vehicles: {camera.vehicles}</span>
                  <span>Alerts: {camera.alerts}</span>
                  <span className={`font-medium ${
                    camera.status === 'active' ? 'text-green-600' : 
                    camera.status === 'maintenance' ? 'text-yellow-600' : 'text-red-600'
                  }`}>
                    {camera.status.charAt(0).toUpperCase() + camera.status.slice(1)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Alert Summary */}
        <div className="mt-6 p-4 bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-medium text-gray-900">Detection Summary</h4>
              <p className="text-sm text-gray-600 mt-1">Real-time AI analysis across all feeds</p>
            </div>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-xl font-bold text-blue-600">99</div>
                <div className="text-xs text-gray-600">Total Vehicles</div>
              </div>
              <div>
                <div className="text-xl font-bold text-red-600">3</div>
                <div className="text-xs text-gray-600">Active Alerts</div>
              </div>
              <div>
                <div className="text-xl font-bold text-green-600">6/6</div>
                <div className="text-xs text-gray-600">Cameras Online</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4 z-50" onClick={() => setShowSettings(false)}>
          <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-5" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Camera View Settings</h3>
            <div className="space-y-4">
              <label className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Show only active cameras</span>
                <input type="checkbox" checked={showOnlyActive} onChange={(e) => setShowOnlyActive(e.target.checked)} />
              </label>
              <label className="flex items-center justify-between">
                <span className="text-sm text-gray-700">Show AI detection overlays</span>
                <input type="checkbox" checked={showOverlays} onChange={(e) => setShowOverlays(e.target.checked)} />
              </label>
            </div>
            <div className="mt-5 flex justify-end space-x-2">
              <button className="px-4 py-2 bg-gray-200 rounded-lg" onClick={() => setShowSettings(false)}>Close</button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg" onClick={() => setShowSettings(false)}>Apply</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}