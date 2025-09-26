import { useState, useEffect } from 'react';
import { Car, Users, AlertTriangle, CheckCircle, Eye, Zap } from 'lucide-react';
import AIDataService, { AIDataMetrics } from '../services/AIDataService';

interface VehicleDetectionProps {
  cameraName: string;
  isActive: boolean;
}

export default function VehicleDetection({ cameraName, isActive }: VehicleDetectionProps) {
  const [vehicles, setVehicles] = useState(0);
  const [alerts, setAlerts] = useState(0);
  const [detectionBoxes, setDetectionBoxes] = useState<Array<{
    id: number;
    x: number;
    y: number;
    width: number;
    height: number;
    type: 'car' | 'truck' | 'bus' | 'motorcycle';
    confidence: number;
  }>>([]);
  
  // Enhanced AI data for reports
  const [aiMetrics, setAiMetrics] = useState({
    totalVehicles: 0,
    averageSpeed: 0,
    congestionLevel: 'low' as 'low' | 'medium' | 'high',
    trafficFlow: 0,
    incidentCount: 0,
    efficiency: 0,
    peakHours: [] as number[],
    vehicleTypes: { car: 0, truck: 0, bus: 0, motorcycle: 0 },
    environmentalImpact: { co2Reduction: 0, fuelSaved: 0 },
    safetyMetrics: { nearMisses: 0, violations: 0, responseTime: 0 }
  });

  const aiService = AIDataService.getInstance();

  // Simulate real-time vehicle detection with comprehensive AI data
  useEffect(() => {
    if (!isActive) return;

    const interval = setInterval(() => {
      // Simulate vehicle count changes
      const newVehicleCount = Math.floor(Math.random() * 15) + 5;
      setVehicles(newVehicleCount);

      // Simulate alerts
      const newAlerts = Math.random() > 0.8 ? Math.floor(Math.random() * 3) : 0;
      setAlerts(newAlerts);

      // Generate detection boxes
      const boxes = Array.from({ length: Math.min(newVehicleCount, 8) }, (_, i) => ({
        id: i,
        x: Math.random() * 70 + 10,
        y: Math.random() * 60 + 15,
        width: 40 + Math.random() * 30,
        height: 25 + Math.random() * 20,
        type: ['car', 'truck', 'bus', 'motorcycle'][Math.floor(Math.random() * 4)] as 'car' | 'truck' | 'bus' | 'motorcycle',
        confidence: 0.7 + Math.random() * 0.3
      }));
      setDetectionBoxes(boxes);

      // Generate comprehensive AI metrics for reports
      const currentHour = new Date().getHours();
      const isPeakHour = (currentHour >= 7 && currentHour <= 9) || (currentHour >= 17 && currentHour <= 19);
      
      const newAiMetrics = {
        totalVehicles: newVehicleCount + Math.floor(Math.random() * 50),
        averageSpeed: Math.floor(Math.random() * 30) + 20,
        congestionLevel: isPeakHour ? (Math.random() > 0.5 ? 'high' : 'medium') : 'low' as 'low' | 'medium' | 'high',
        trafficFlow: Math.floor(Math.random() * 100),
        incidentCount: newAlerts,
        efficiency: Math.floor(Math.random() * 20) + 80,
        peakHours: [7, 8, 9, 17, 18, 19],
        vehicleTypes: {
          car: Math.floor(newVehicleCount * 0.7),
          truck: Math.floor(newVehicleCount * 0.15),
          bus: Math.floor(newVehicleCount * 0.1),
          motorcycle: Math.floor(newVehicleCount * 0.05)
        },
        environmentalImpact: {
          co2Reduction: Math.floor(Math.random() * 50) + 20,
          fuelSaved: Math.floor(Math.random() * 100) + 50
        },
        safetyMetrics: {
          nearMisses: Math.floor(Math.random() * 3),
          violations: Math.floor(Math.random() * 5),
          responseTime: Math.floor(Math.random() * 30) + 10
        }
      };
      
      setAiMetrics(newAiMetrics);

      // Send data to AI service for report generation
      const aiData: AIDataMetrics = {
        ...newAiMetrics,
        timestamp: new Date().toISOString(),
        cameraId: `camera-${cameraName.replace(/\s+/g, '-').toLowerCase()}`,
        cameraName: cameraName
      };
      
      aiService.addCameraData(aiData);
    }, 2000);

    return () => clearInterval(interval);
  }, [isActive]);

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case 'truck': return '🚛';
      case 'bus': return '🚌';
      case 'motorcycle': return '🏍️';
      default: return '🚗';
    }
  };

  const getVehicleColor = (type: string) => {
    switch (type) {
      case 'truck': return 'border-orange-400 bg-orange-400/20';
      case 'bus': return 'border-blue-400 bg-blue-400/20';
      case 'motorcycle': return 'border-purple-400 bg-purple-400/20';
      default: return 'border-green-400 bg-green-400/20';
    }
  };

  return (
    <div className="bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-white/20">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Zap className="w-5 h-5 text-blue-600" />
            <span className="font-medium text-gray-900 text-sm">{cameraName}</span>
          </div>
          <div className="flex items-center space-x-1">
            <div className={`w-2 h-2 rounded-full ${
              isActive ? 'bg-green-500 animate-pulse' : 'bg-red-500'
            }`} />
            <span className="text-xs text-gray-600">AI Active</span>
          </div>
        </div>
      </div>

      {/* AI Detection Feed */}
      <div className="relative bg-gray-900 aspect-video">
        {isActive ? (
          <>
            {/* Simulated Video Background */}
            <div className="w-full h-full bg-gradient-to-br from-gray-800 via-gray-700 to-gray-600 flex items-center justify-center">
              <div className="text-center text-gray-300">
                <Eye className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">AI Detection Feed</p>
                <div className="mt-2 flex justify-center space-x-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></div>
                  <span className="text-xs">ANALYZING</span>
                </div>
              </div>
            </div>

            {/* AI Detection Overlays */}
            <div className="absolute inset-0">
              {detectionBoxes.map((box) => (
                <div
                  key={box.id}
                  className={`absolute border-2 ${getVehicleColor(box.type)} animate-pulse`}
                  style={{
                    left: `${box.x}%`,
                    top: `${box.y}%`,
                    width: `${box.width}px`,
                    height: `${box.height}px`
                  }}
                >
                  <div className="bg-white/90 text-black text-xs px-1 py-0.5 font-medium flex items-center space-x-1">
                    <span>{getVehicleIcon(box.type)}</span>
                    <span className="capitalize">{box.type}</span>
                    <span className="text-gray-600">({Math.round(box.confidence * 100)}%)</span>
                  </div>
                </div>
              ))}
            </div>

            {/* AI Stats Overlay */}
            <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <Car className="w-3 h-3" />
                  <span>{vehicles} detected</span>
                </div>
                {alerts > 0 && (
                  <div className="flex items-center space-x-1 text-red-400">
                    <AlertTriangle className="w-3 h-3" />
                    <span>{alerts} alerts</span>
                  </div>
                )}
              </div>
            </div>

            {/* AI Processing Indicator */}
            <div className="absolute top-2 right-2 bg-blue-600/90 text-white px-2 py-1 rounded text-xs flex items-center space-x-1">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
              <span>AI Processing</span>
            </div>
          </>
        ) : (
          <div className="w-full h-full bg-gray-800 flex items-center justify-center">
            <div className="text-center text-gray-400">
              <Zap className="w-8 h-8 mx-auto mb-2" />
              <p className="text-sm">AI Detection Offline</p>
              <p className="text-xs">System Initializing</p>
            </div>
          </div>
        )}
      </div>

      {/* AI Detection Stats */}
      <div className="p-3 bg-white/20">
        <div className="grid grid-cols-3 gap-2 text-xs">
          <div className="text-center">
            <div className="font-medium text-blue-600">{vehicles}</div>
            <div className="text-gray-600">Vehicles</div>
          </div>
          <div className="text-center">
            <div className="font-medium text-red-600">{alerts}</div>
            <div className="text-gray-600">Alerts</div>
          </div>
          <div className="text-center">
            <div className="font-medium text-green-600">98%</div>
            <div className="text-gray-600">Accuracy</div>
          </div>
        </div>
      </div>
    </div>
  );
}
