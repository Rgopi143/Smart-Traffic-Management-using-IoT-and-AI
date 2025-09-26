import { useState } from 'react';
import type { FC } from 'react';
import { 
  ZoomIn, ZoomOut, RotateCcw, Layers, Grid, MapPin, Map, Navigation, 
  Car, AlertTriangle, Camera, BarChart, Eye, EyeOff
} from 'lucide-react';

interface MapLayers {
  traffic: boolean;
  incidents: boolean;
  cameras: boolean;
  signals: boolean;
  heatmap: boolean;
}

interface Intersection {
  id: number;
  x: number;
  y: number;
  status: string;
  name: string;
  hasCamera: boolean;
}

const TrafficMap: FC = () => {
  const [zoomLevel, setZoomLevel] = useState(1);
  const [layout, setLayout] = useState('default');
  const [showLayoutMenu, setShowLayoutMenu] = useState(false);
  const [showLayersMenu, setShowLayersMenu] = useState(false);
  const [activeLayers, setActiveLayers] = useState<MapLayers>({
    traffic: true,
    incidents: true,
    cameras: true,
    signals: true,
    heatmap: true
  });

  const layouts = [
    { id: 'default', name: 'Default View', icon: Map },
    { id: 'satellite', name: 'Satellite View', icon: Navigation },
    { id: 'grid', name: 'Grid View', icon: Grid },
    { id: 'points', name: 'Points of Interest', icon: MapPin }
  ];

  interface Intersection {
    id: number;
    x: number;
    y: number;
    status: string;
    name: string;
    hasCamera: boolean;
  }

  const intersections: Intersection[] = [
    { id: 1, x: 25, y: 30, status: 'green', name: 'Main St & 1st Ave', hasCamera: true },
    { id: 2, x: 60, y: 25, status: 'red', name: 'Highway 101 & Oak St', hasCamera: true },
    { id: 3, x: 45, y: 60, status: 'yellow', name: 'Park Ave & 3rd St', hasCamera: false },
    { id: 4, x: 75, y: 70, status: 'green', name: 'Downtown & Market', hasCamera: true }
  ];

  const roads = [
    { id: 1, congestion: 'high', path: 'M 20 30 Q 40 25 60 25', incidents: 1 },
    { id: 2, congestion: 'medium', path: 'M 25 30 L 25 60 L 45 60', incidents: 0 },
    { id: 3, congestion: 'low', path: 'M 60 25 L 75 70', incidents: 2 },
    { id: 4, congestion: 'medium', path: 'M 45 60 L 75 70', incidents: 0 }
  ];

  return (
    <div className="p-6 min-h-screen bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Live Traffic Map</h3>
            <p className="text-sm text-gray-600">Real-time congestion monitoring</p>
          </div>
          <div className="flex items-center space-x-2">
            {/* Layout Menu */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowLayoutMenu(!showLayoutMenu);
                  setShowLayersMenu(false);
                }}
                className="p-2 bg-white/30 hover:bg-white/40 rounded-lg transition-colors"
                title="Change Map Layout"
              >
                <Map className="w-5 h-5 text-gray-700" />
              </button>

              {/* Layout Menu Dropdown */}
              {showLayoutMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="p-2 space-y-1">
                    {layouts.map((layoutOption) => {
                      const Icon = layoutOption.icon;
                      return (
                        <button
                          key={layoutOption.id}
                          onClick={() => {
                            setLayout(layoutOption.id);
                            setShowLayoutMenu(false);
                          }}
                          className={`w-full flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                            layout === layoutOption.id 
                              ? 'bg-blue-50 text-blue-600' 
                              : 'hover:bg-gray-50 text-gray-700'
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                          <span>{layoutOption.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Layers Menu */}
            <div className="relative">
              <button 
                onClick={() => {
                  setShowLayersMenu(!showLayersMenu);
                  setShowLayoutMenu(false);
                }}
                className="p-2 bg-white/30 hover:bg-white/40 rounded-lg transition-colors"
                title="Toggle Map Layers"
              >
                <Layers className="w-5 h-5 text-gray-700" />
              </button>

              {/* Layers Menu Dropdown */}
              {showLayersMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">Map Layers</h3>
                    <div className="space-y-2">
                      <label className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <div className="flex items-center space-x-2">
                          <Car className="w-4 h-4 text-blue-500" />
                          <span className="text-sm text-gray-700">Traffic Flow</span>
                        </div>
                        <button
                          onClick={() => setActiveLayers(prev => ({ ...prev, traffic: !prev.traffic }))}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          {activeLayers.traffic ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                      </label>
                      <label className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <div className="flex items-center space-x-2">
                          <AlertTriangle className="w-4 h-4 text-yellow-500" />
                          <span className="text-sm text-gray-700">Incidents</span>
                        </div>
                        <button
                          onClick={() => setActiveLayers(prev => ({ ...prev, incidents: !prev.incidents }))}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          {activeLayers.incidents ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                      </label>
                      <label className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg cursor-pointer">
                        <div className="flex items-center space-x-2">
                          <Camera className="w-4 h-4 text-purple-500" />
                          <span className="text-sm text-gray-700">Cameras</span>
                        </div>
                        <button
                          onClick={() => setActiveLayers(prev => ({ ...prev, cameras: !prev.cameras }))}
                          className="text-gray-400 hover:text-gray-600"
                        >
                          {activeLayers.cameras ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                        </button>
                      </label>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <button 
              onClick={() => setZoomLevel(Math.max(0.5, zoomLevel - 0.1))}
              className="p-2 bg-white/30 hover:bg-white/40 rounded-lg transition-colors"
              title="Zoom Out"
            >
              <ZoomOut className="w-5 h-5 text-gray-700" />
            </button>
            <button 
              onClick={() => setZoomLevel(Math.min(2, zoomLevel + 0.1))}
              className="p-2 bg-white/30 hover:bg-white/40 rounded-lg transition-colors"
              title="Zoom In"
            >
              <ZoomIn className="w-5 h-5 text-gray-700" />
            </button>
            <button 
              onClick={() => setZoomLevel(1)}
              className="p-2 bg-white/30 hover:bg-white/40 rounded-lg transition-colors"
              title="Reset View"
            >
              <RotateCcw className="w-5 h-5 text-gray-700" />
            </button>
          </div>
        </div>

        <div className="relative bg-gradient-to-br from-green-50 via-blue-50 to-purple-50 rounded-xl overflow-hidden">
          <svg 
            className="w-full h-[600px] rounded-xl overflow-hidden"
            viewBox="0 0 100 100"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            {/* Background */}
            <rect width="100" height="100" fill={layout === 'satellite' ? '#1a365d' : '#f8fafc'} />
            
            {/* Grid Layout */}
            {layout === 'grid' && (
              <g>
                {Array.from({ length: 10 }).map((_, i) => (
                  <g key={i}>
                    <line
                      x1={i * 10}
                      y1="0"
                      x2={i * 10}
                      y2="100"
                      stroke="#e2e8f0"
                      strokeWidth="0.2"
                    />
                    <line
                      x1="0"
                      y1={i * 10}
                      x2="100"
                      y2={i * 10}
                      stroke="#e2e8f0"
                      strokeWidth="0.2"
                    />
                  </g>
                ))}
              </g>
            )}

            {/* Heat Map Layer */}
            {activeLayers.heatmap && roads.map(road => (
              <g key={`heat-${road.id}`}>
                <path
                  d={road.path}
                  stroke={
                    road.congestion === 'high' ? '#ef4444' : 
                    road.congestion === 'medium' ? '#f97316' : '#22c55e'
                  }
                  strokeWidth="8"
                  strokeOpacity="0.2"
                  fill="none"
                />
              </g>
            ))}

            {/* Roads Layer */}
            {activeLayers.traffic && roads.map(road => (
              <g key={road.id}>
                <path
                  d={road.path}
                  stroke={
                    layout === 'satellite' 
                      ? road.congestion === 'high' ? '#fca5a5' : road.congestion === 'medium' ? '#fdba74' : '#86efac'
                      : road.congestion === 'high' ? '#ef4444' : road.congestion === 'medium' ? '#f97316' : '#22c55e'
                  }
                  strokeWidth={layout === 'grid' ? '3' : '2'}
                  strokeDasharray={layout === 'grid' ? '1,1' : 'none'}
                  fill="none"
                />
              </g>
            ))}

            {/* Intersections Layer */}
            {intersections.map(intersection => (
              <g key={intersection.id}>
                {/* Signal Status */}
                {activeLayers.signals && (
                  <circle
                    cx={intersection.x}
                    cy={intersection.y}
                    r={layout === 'points' ? '3' : '2'}
                    fill={
                      layout === 'satellite'
                        ? intersection.status === 'red' ? '#fca5a5' 
                          : intersection.status === 'yellow' ? '#fdba74' 
                          : '#86efac'
                        : intersection.status === 'red' ? '#ef4444'
                          : intersection.status === 'yellow' ? '#f97316' 
                          : '#22c55e'
                    }
                    className={layout === 'points' ? 'animate-pulse' : ''}
                  />
                )}

                {/* Camera Icon */}
                {activeLayers.cameras && intersection.hasCamera && (
                  <g transform={`translate(${intersection.x - 1.5} ${intersection.y - 4})`}>
                    <circle
                      cx="1.5"
                      cy="1.5"
                      r="2"
                      fill="#8b5cf6"
                      fillOpacity="0.2"
                    />
                    <path
                      d="M0 0h3v2h-3z"
                      fill="#8b5cf6"
                      transform="translate(0 0.5)"
                    />
                  </g>
                )}

                <text
                  x={intersection.x + 3}
                  y={intersection.y - 2}
                  className="text-[2px]"
                  fill={layout === 'satellite' ? '#e2e8f0' : '#475569'}
                >
                  {intersection.name}
                </text>
              </g>
            ))}
          </svg>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 bg-white/80 backdrop-blur-sm rounded-lg p-3">
            <h4 className="font-medium text-sm text-gray-900 mb-2">Traffic Status</h4>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                <span>Light Traffic</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-3 h-3 bg-amber-500 rounded-full"></div>
                <span>Moderate Traffic</span>
              </div>
              <div className="flex items-center space-x-2 text-xs">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <span>Heavy Traffic</span>
              </div>
            </div>
          </div>

          {/* Live Stats */}
          <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-sm rounded-lg p-3">
            <div className="flex items-center space-x-2 text-sm">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="font-medium">Live</span>
            </div>
            <div className="mt-2 space-y-1 text-xs text-gray-600">
              <div>Zoom: {(zoomLevel * 100).toFixed(0)}%</div>
              <div>Active Signals: 24</div>
              <div>Avg Speed: 32 mph</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrafficMap;