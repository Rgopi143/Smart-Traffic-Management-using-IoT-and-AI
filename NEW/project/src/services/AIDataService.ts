// AI Data Service for aggregating live camera feed data
export interface AIDataMetrics {
  totalVehicles: number;
  averageSpeed: number;
  congestionLevel: 'low' | 'medium' | 'high';
  trafficFlow: number;
  incidentCount: number;
  efficiency: number;
  peakHours: number[];
  vehicleTypes: {
    car: number;
    truck: number;
    bus: number;
    motorcycle: number;
  };
  environmentalImpact: {
    co2Reduction: number;
    fuelSaved: number;
  };
  safetyMetrics: {
    nearMisses: number;
    violations: number;
    responseTime: number;
  };
  timestamp: string;
  cameraId: string;
  cameraName: string;
  // AI Predictions
  predictedFlow: number;
  predictedWaitTime: number;
  predictedCongestion: 'low' | 'medium' | 'high';
  trafficTiming: {
    currentPhase: number;
    predictedNextPhase: number;
    optimalTiming: number;
    currentWait: number;
    predictedWait: number;
  };
  aiInsights: {
    recommendation: string;
    confidence: number;
    optimizationPotential: number;
  };
}

export interface AggregatedAIData {
  totalCameras: number;
  activeCameras: number;
  totalVehicles: number;
  averageSpeed: number;
  overallCongestion: 'low' | 'medium' | 'high';
  totalIncidents: number;
  systemEfficiency: number;
  environmentalSavings: {
    totalCo2Reduction: number;
    totalFuelSaved: number;
  };
  safetySummary: {
    totalNearMisses: number;
    totalViolations: number;
    averageResponseTime: number;
  };
  vehicleDistribution: {
    car: number;
    truck: number;
    bus: number;
    motorcycle: number;
  };
  peakTrafficHours: number[];
  realTimeAlerts: Array<{
    id: string;
    type: 'congestion' | 'incident' | 'maintenance' | 'safety';
    severity: 'low' | 'medium' | 'high';
    location: string;
    timestamp: string;
    description: string;
  }>;
  cameraMetrics: AIDataMetrics[];
  // AI-Powered Live Statistics
  liveStatistics: {
    averageWaitTime: number;
    predictedWaitTime: number;
    trafficFlowEfficiency: number;
    aiOptimizationScore: number;
    realTimePredictions: {
      next15Minutes: number;
      next30Minutes: number;
      nextHour: number;
    };
    timingPredictions: {
      optimalSignalTiming: number;
      currentEfficiency: number;
      potentialImprovement: number;
    };
  };
}

class AIDataService {
  private static instance: AIDataService;
  private data: AIDataMetrics[] = [];
  private listeners: Array<(data: AggregatedAIData) => void> = [];
  private predictionInterval: NodeJS.Timeout | null = null;

  static getInstance(): AIDataService {
    if (!AIDataService.instance) {
      AIDataService.instance = new AIDataService();
    }
    return AIDataService.instance;
  }

  constructor() {
    this.startLivePredictions();
  }

  // Add AI data from a camera feed
  addCameraData(data: AIDataMetrics): void {
    const existingIndex = this.data.findIndex(d => d.cameraId === data.cameraId);
    if (existingIndex >= 0) {
      this.data[existingIndex] = data;
    } else {
      this.data.push(data);
    }
    this.notifyListeners();
  }

  // Start live AI predictions
  private startLivePredictions(): void {
    this.predictionInterval = setInterval(() => {
      this.updateLivePredictions();
    }, 5000); // Update every 5 seconds
  }

  // Update live predictions for all cameras
  private updateLivePredictions(): void {
    this.data.forEach(camera => {
      const predictions = this.calculateAIPredictions(camera);
      camera.predictedFlow = predictions.predictedFlow;
      camera.predictedWaitTime = predictions.predictedWaitTime;
      camera.predictedCongestion = predictions.predictedCongestion;
      camera.trafficTiming = predictions.trafficTiming;
      camera.aiInsights = predictions.aiInsights;
    });
    this.notifyListeners();
  }

  // Calculate AI predictions based on current data
  private calculateAIPredictions(camera: AIDataMetrics): {
    predictedFlow: number;
    predictedWaitTime: number;
    predictedCongestion: 'low' | 'medium' | 'high';
    trafficTiming: {
      currentPhase: number;
      predictedNextPhase: number;
      optimalTiming: number;
      currentWait: number;
      predictedWait: number;
    };
    aiInsights: {
      recommendation: string;
      confidence: number;
      optimizationPotential: number;
    };
  } {
    // AI-powered traffic flow prediction
    const baseFlow = camera.trafficFlow;
    const timeOfDay = new Date().getHours();
    const dayOfWeek = new Date().getDay();
    
    // Calculate predicted flow based on historical patterns and current conditions
    const timeFactor = this.getTimeBasedFactor(timeOfDay, dayOfWeek);
    const congestionFactor = this.getCongestionFactor(camera.congestionLevel);
    const predictedFlow = Math.round(baseFlow * timeFactor * congestionFactor);

    // Predict wait time based on current congestion and flow
    const predictedWaitTime = this.calculatePredictedWaitTime(camera, predictedFlow);

    // Predict congestion level
    const predictedCongestion = this.predictCongestionLevel(predictedFlow, camera.totalVehicles);

    // Calculate optimal traffic timing
    const trafficTiming = this.calculateOptimalTiming(camera, predictedFlow);

    // Generate AI insights
    const aiInsights = this.generateAIInsights(camera, predictedFlow, predictedWaitTime);

    return {
      predictedFlow,
      predictedWaitTime,
      predictedCongestion,
      trafficTiming,
      aiInsights
    };
  }

  // Get time-based factor for predictions
  private getTimeBasedFactor(hour: number, dayOfWeek: number): number {
    const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
    const isPeakHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19);
    
    if (isWeekend) {
      return isPeakHour ? 1.3 : 0.8;
    } else {
      return isPeakHour ? 1.5 : 1.0;
    }
  }

  // Get congestion factor
  private getCongestionFactor(level: 'low' | 'medium' | 'high'): number {
    switch (level) {
      case 'low': return 0.8;
      case 'medium': return 1.2;
      case 'high': return 1.5;
      default: return 1.0;
    }
  }

  // Calculate predicted wait time
  private calculatePredictedWaitTime(camera: AIDataMetrics, predictedFlow: number): number {
    const baseWait = camera.totalVehicles * 0.1; // Base wait time per vehicle
    const flowFactor = predictedFlow > camera.trafficFlow ? 1.2 : 0.9;
    const congestionFactor = camera.congestionLevel === 'high' ? 1.5 : camera.congestionLevel === 'medium' ? 1.2 : 1.0;
    
    return Math.round(baseWait * flowFactor * congestionFactor * 10) / 10; // Round to 1 decimal
  }

  // Predict congestion level
  private predictCongestionLevel(predictedFlow: number, totalVehicles: number): 'low' | 'medium' | 'high' {
    const density = totalVehicles / predictedFlow;
    if (density > 0.8) return 'high';
    if (density > 0.5) return 'medium';
    return 'low';
  }

  // Calculate optimal traffic timing
  private calculateOptimalTiming(camera: AIDataMetrics, predictedFlow: number): {
    currentPhase: number;
    predictedNextPhase: number;
    optimalTiming: number;
    currentWait: number;
    predictedWait: number;
  } {
    const currentPhase = Math.floor(Math.random() * 4) + 1; // Simulate current signal phase
    const optimalTiming = Math.max(30, Math.min(120, predictedFlow / 10)); // Optimal timing based on flow
    const currentWait = camera.totalVehicles * 0.05; // Current wait time
    const predictedWait = predictedFlow * 0.03; // Predicted wait time

    return {
      currentPhase,
      predictedNextPhase: (currentPhase % 4) + 1,
      optimalTiming,
      currentWait: Math.round(currentWait * 10) / 10,
      predictedWait: Math.round(predictedWait * 10) / 10
    };
  }

  // Generate AI insights and recommendations
  private generateAIInsights(camera: AIDataMetrics, predictedFlow: number, predictedWaitTime: number): {
    recommendation: string;
    confidence: number;
    optimizationPotential: number;
  } {
    const recommendations = [
      "Optimize signal timing for better flow",
      "Consider alternative routes for heavy traffic",
      "Adjust signal phases to reduce wait times",
      "Implement adaptive signal control",
      "Monitor congestion patterns for optimization"
    ];

    const confidence = Math.min(95, 70 + (camera.efficiency * 0.25));
    const optimizationPotential = Math.min(30, (predictedWaitTime - camera.trafficTiming?.currentWait || 0) * 2);

    return {
      recommendation: recommendations[Math.floor(Math.random() * recommendations.length)],
      confidence: Math.round(confidence),
      optimizationPotential: Math.round(optimizationPotential)
    };
  }

  // Get aggregated data for reports
  getAggregatedData(): AggregatedAIData {
    const activeData = this.data.filter(d => d.timestamp);
    const totalCameras = this.data.length;
    const activeCameras = activeData.length;

    if (activeCameras === 0) {
      return {
        totalCameras: 0,
        activeCameras: 0,
        totalVehicles: 0,
        averageSpeed: 0,
        overallCongestion: 'low',
        totalIncidents: 0,
        systemEfficiency: 0,
        environmentalSavings: { totalCo2Reduction: 0, totalFuelSaved: 0 },
        safetySummary: { totalNearMisses: 0, totalViolations: 0, averageResponseTime: 0 },
        vehicleDistribution: { car: 0, truck: 0, bus: 0, motorcycle: 0 },
        peakTrafficHours: [],
        realTimeAlerts: [],
        cameraMetrics: []
      };
    }

    const totalVehicles = activeData.reduce((sum, d) => sum + d.totalVehicles, 0);
    const averageSpeed = activeData.reduce((sum, d) => sum + d.averageSpeed, 0) / activeCameras;
    const totalIncidents = activeData.reduce((sum, d) => sum + d.incidentCount, 0);
    const systemEfficiency = activeData.reduce((sum, d) => sum + d.efficiency, 0) / activeCameras;

    // Calculate overall congestion level
    const congestionScores = activeData.map(d => 
      d.congestionLevel === 'high' ? 3 : d.congestionLevel === 'medium' ? 2 : 1
    );
    const avgCongestionScore = congestionScores.reduce((sum, score) => sum + score, 0) / activeCameras;
    const overallCongestion = avgCongestionScore >= 2.5 ? 'high' : avgCongestionScore >= 1.5 ? 'medium' : 'low';

    // Aggregate environmental data
    const totalCo2Reduction = activeData.reduce((sum, d) => sum + d.environmentalImpact.co2Reduction, 0);
    const totalFuelSaved = activeData.reduce((sum, d) => sum + d.environmentalImpact.fuelSaved, 0);

    // Aggregate safety data
    const totalNearMisses = activeData.reduce((sum, d) => sum + d.safetyMetrics.nearMisses, 0);
    const totalViolations = activeData.reduce((sum, d) => sum + d.safetyMetrics.violations, 0);
    const averageResponseTime = activeData.reduce((sum, d) => sum + d.safetyMetrics.responseTime, 0) / activeCameras;

    // Aggregate vehicle distribution
    const vehicleDistribution = activeData.reduce((acc, d) => ({
      car: acc.car + d.vehicleTypes.car,
      truck: acc.truck + d.vehicleTypes.truck,
      bus: acc.bus + d.vehicleTypes.bus,
      motorcycle: acc.motorcycle + d.vehicleTypes.motorcycle
    }), { car: 0, truck: 0, bus: 0, motorcycle: 0 });

    // Generate real-time alerts based on AI data
    const realTimeAlerts = this.generateRealTimeAlerts(activeData);

    // Calculate live statistics with AI predictions
    const liveStatistics = this.calculateLiveStatistics(activeData);

    return {
      totalCameras,
      activeCameras,
      totalVehicles,
      averageSpeed: Math.round(averageSpeed),
      overallCongestion,
      totalIncidents,
      systemEfficiency: Math.round(systemEfficiency),
      environmentalSavings: {
        totalCo2Reduction,
        totalFuelSaved
      },
      safetySummary: {
        totalNearMisses,
        totalViolations,
        averageResponseTime: Math.round(averageResponseTime)
      },
      vehicleDistribution,
      peakTrafficHours: [7, 8, 9, 17, 18, 19],
      realTimeAlerts,
      cameraMetrics: activeData,
      liveStatistics
    };
  }

  // Calculate live statistics with AI predictions
  private calculateLiveStatistics(activeData: AIDataMetrics[]): {
    averageWaitTime: number;
    predictedWaitTime: number;
    trafficFlowEfficiency: number;
    aiOptimizationScore: number;
    realTimePredictions: {
      next15Minutes: number;
      next30Minutes: number;
      nextHour: number;
    };
    timingPredictions: {
      optimalSignalTiming: number;
      currentEfficiency: number;
      potentialImprovement: number;
    };
  } {
    if (activeData.length === 0) {
      return {
        averageWaitTime: 0,
        predictedWaitTime: 0,
        trafficFlowEfficiency: 0,
        aiOptimizationScore: 0,
        realTimePredictions: {
          next15Minutes: 0,
          next30Minutes: 0,
          nextHour: 0
        },
        timingPredictions: {
          optimalSignalTiming: 0,
          currentEfficiency: 0,
          potentialImprovement: 0
        }
      };
    }

    // Calculate average wait times
    const averageWaitTime = activeData.reduce((sum, d) => sum + (d.trafficTiming?.currentWait || 0), 0) / activeData.length;
    const predictedWaitTime = activeData.reduce((sum, d) => sum + (d.predictedWaitTime || 0), 0) / activeData.length;

    // Calculate traffic flow efficiency
    const totalFlow = activeData.reduce((sum, d) => sum + d.trafficFlow, 0);
    const totalPredictedFlow = activeData.reduce((sum, d) => sum + (d.predictedFlow || 0), 0);
    const trafficFlowEfficiency = totalPredictedFlow > 0 ? (totalFlow / totalPredictedFlow) * 100 : 0;

    // Calculate AI optimization score
    const aiOptimizationScore = activeData.reduce((sum, d) => sum + (d.aiInsights?.optimizationPotential || 0), 0) / activeData.length;

    // Calculate real-time predictions
    const currentHour = new Date().getHours();
    const next15Minutes = this.predictTrafficFlow(activeData, 0.25); // 15 minutes = 0.25 hours
    const next30Minutes = this.predictTrafficFlow(activeData, 0.5); // 30 minutes = 0.5 hours
    const nextHour = this.predictTrafficFlow(activeData, 1); // 1 hour

    // Calculate timing predictions
    const optimalSignalTiming = activeData.reduce((sum, d) => sum + (d.trafficTiming?.optimalTiming || 0), 0) / activeData.length;
    const currentEfficiency = activeData.reduce((sum, d) => sum + d.efficiency, 0) / activeData.length;
    const potentialImprovement = activeData.reduce((sum, d) => sum + (d.aiInsights?.optimizationPotential || 0), 0) / activeData.length;

    return {
      averageWaitTime: Math.round(averageWaitTime * 10) / 10,
      predictedWaitTime: Math.round(predictedWaitTime * 10) / 10,
      trafficFlowEfficiency: Math.round(trafficFlowEfficiency * 10) / 10,
      aiOptimizationScore: Math.round(aiOptimizationScore * 10) / 10,
      realTimePredictions: {
        next15Minutes: Math.round(next15Minutes),
        next30Minutes: Math.round(next30Minutes),
        nextHour: Math.round(nextHour)
      },
      timingPredictions: {
        optimalSignalTiming: Math.round(optimalSignalTiming),
        currentEfficiency: Math.round(currentEfficiency),
        potentialImprovement: Math.round(potentialImprovement)
      }
    };
  }

  // Predict traffic flow for future time periods
  private predictTrafficFlow(activeData: AIDataMetrics[], hoursAhead: number): number {
    const currentFlow = activeData.reduce((sum, d) => sum + d.trafficFlow, 0);
    const predictedFlow = activeData.reduce((sum, d) => sum + (d.predictedFlow || 0), 0);
    
    // Apply time-based factors
    const timeFactor = this.getTimeBasedFactor(
      new Date().getHours() + Math.floor(hoursAhead),
      new Date().getDay()
    );
    
    return Math.round((predictedFlow * timeFactor) / activeData.length);
  }

  private generateRealTimeAlerts(data: AIDataMetrics[]): Array<{
    id: string;
    type: 'congestion' | 'incident' | 'maintenance' | 'safety';
    severity: 'low' | 'medium' | 'high';
    location: string;
    timestamp: string;
    description: string;
  }> {
    const alerts = [];
    
    data.forEach(camera => {
      // Congestion alerts
      if (camera.congestionLevel === 'high') {
        alerts.push({
          id: `congestion-${camera.cameraId}`,
          type: 'congestion' as const,
          severity: 'high' as const,
          location: camera.cameraName,
          timestamp: camera.timestamp,
          description: `High congestion detected: ${camera.totalVehicles} vehicles, ${camera.averageSpeed} km/h average speed`
        });
      }

      // Incident alerts
      if (camera.incidentCount > 0) {
        alerts.push({
          id: `incident-${camera.cameraId}`,
          type: 'incident' as const,
          severity: camera.incidentCount > 2 ? 'high' : 'medium' as const,
          location: camera.cameraName,
          timestamp: camera.timestamp,
          description: `${camera.incidentCount} incidents detected requiring attention`
        });
      }

      // Safety alerts
      if (camera.safetyMetrics.nearMisses > 1 || camera.safetyMetrics.violations > 2) {
        alerts.push({
          id: `safety-${camera.cameraId}`,
          type: 'safety' as const,
          severity: 'medium' as const,
          location: camera.cameraName,
          timestamp: camera.timestamp,
          description: `Safety concerns: ${camera.safetyMetrics.nearMisses} near misses, ${camera.safetyMetrics.violations} violations`
        });
      }
    });

    return alerts;
  }

  // Subscribe to data updates
  subscribe(listener: (data: AggregatedAIData) => void): () => void {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  // Cleanup method to stop predictions
  destroy(): void {
    if (this.predictionInterval) {
      clearInterval(this.predictionInterval);
      this.predictionInterval = null;
    }
  }

  private notifyListeners(): void {
    const aggregatedData = this.getAggregatedData();
    this.listeners.forEach(listener => listener(aggregatedData));
  }

  // Get data for specific report types
  getDataForReport(reportType: string): any {
    const aggregated = this.getAggregatedData();
    
    switch (reportType) {
      case 'summary':
        return {
          overview: {
            totalVehicles: aggregated.totalVehicles,
            systemEfficiency: aggregated.systemEfficiency,
            totalIncidents: aggregated.totalIncidents,
            overallCongestion: aggregated.overallCongestion
          },
          environmental: aggregated.environmentalSavings,
          safety: aggregated.safetySummary
        };
      
      case 'traffic':
        return {
          flow: {
            totalVehicles: aggregated.totalVehicles,
            averageSpeed: aggregated.averageSpeed,
            congestion: aggregated.overallCongestion,
            peakHours: aggregated.peakTrafficHours
          },
          distribution: aggregated.vehicleDistribution,
          efficiency: aggregated.systemEfficiency
        };
      
      case 'incidents':
        return {
          totalIncidents: aggregated.totalIncidents,
          alerts: aggregated.realTimeAlerts,
          responseTime: aggregated.safetySummary.averageResponseTime,
          safetyMetrics: aggregated.safetySummary
        };
      
      case 'efficiency':
        return {
          systemEfficiency: aggregated.systemEfficiency,
          environmentalImpact: aggregated.environmentalSavings,
          performance: {
            totalCameras: aggregated.totalCameras,
            activeCameras: aggregated.activeCameras,
            uptime: (aggregated.activeCameras / aggregated.totalCameras) * 100
          }
        };
      
      default:
        return aggregated;
    }
  }
}

export default AIDataService;

