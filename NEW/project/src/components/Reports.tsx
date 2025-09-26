import { useState, useEffect } from 'react';
import { Download, FileText, Calendar, Filter, Share2, Printer } from 'lucide-react';
import AIDataService from '../services/AIDataService';

export default function Reports() {
  const [selectedReport, setSelectedReport] = useState('summary');
  const [dateRange, setDateRange] = useState('week');
  const [showOnlyCompleted, setShowOnlyCompleted] = useState(false);
  const [aiData, setAiData] = useState<any>(null);
  const [insights, setInsights] = useState([
    'Traffic flow improved by 18.5% compared to last period',
    'Average wait time reduced to 1.2 minutes',
    '3 incidents successfully managed with minimal impact',
    'AI predictions achieved 94.7% accuracy rate'
  ]);
  const [selectedInsights, setSelectedInsights] = useState<number[]>([0,1,2,3]);

  const aiService = AIDataService.getInstance();

  // Subscribe to AI data updates
  useEffect(() => {
    const unsubscribe = aiService.subscribe((data) => {
      setAiData(data);
      
      // Generate dynamic insights based on live AI data
      const newInsights = generateDynamicInsights(data);
      setInsights(newInsights);
    });

    return unsubscribe;
  }, []);

  const reportTypes = [
    { id: 'summary', name: 'Executive Summary', description: 'High-level overview of system performance' },
    { id: 'traffic', name: 'Traffic Analysis', description: 'Detailed traffic flow and congestion data' },
    { id: 'signals', name: 'Signal Performance', description: 'Traffic signal efficiency and timing analysis' },
    { id: 'incidents', name: 'Incident Report', description: 'Emergency responses and system alerts' },
    { id: 'efficiency', name: 'System Efficiency', description: 'AI optimization and improvement metrics' }
  ];

  const [recentReports, setRecentReports] = useState(
    [
      {
        name: 'Weekly Traffic Summary',
        date: '2025-01-20',
        type: 'summary',
        size: '2.4 MB',
        status: 'completed'
      },
      {
        name: 'Signal Performance Analysis',
        date: '2025-01-19',
        type: 'signals',
        size: '1.8 MB',
        status: 'completed'
      },
      {
        name: 'Incident Response Review',
        date: '2025-01-18',
        type: 'incidents',
        size: '956 KB',
        status: 'processing'
      },
      {
        name: 'Monthly Efficiency Report',
        date: '2025-01-15',
        type: 'efficiency',
        size: '3.2 MB',
        status: 'completed'
      }
    ]
  );

  // Generate dynamic insights based on live AI data
  const generateDynamicInsights = (data: any) => {
    if (!data) return insights;
    
    return [
      `Traffic flow efficiency: ${data.systemEfficiency}% (${data.totalVehicles} vehicles detected)`,
      `Average speed: ${data.averageSpeed} km/h with ${data.overallCongestion} congestion level`,
      `${data.totalIncidents} incidents detected and managed with ${data.safetySummary.averageResponseTime}min response time`,
      `AI system accuracy: ${data.systemEfficiency}% with ${data.activeCameras}/${data.totalCameras} cameras active`,
      `Environmental impact: ${data.environmentalSavings.totalCo2Reduction}kg CO2 reduction, ${data.environmentalSavings.totalFuelSaved}L fuel saved`,
      `Safety metrics: ${data.safetySummary.totalNearMisses} near misses, ${data.safetySummary.totalViolations} violations detected`
    ];
  };

  const handleGenerateReport = () => {
    // Require at least one key point
    if (selectedInsights.length === 0) {
      alert('Select at least one key point to include in the report.');
      return;
    }

    // Get AI data for the selected report type (for future use)
    // const reportData = aiService.getDataForReport(selectedReport);
    const selectedTexts = selectedInsights.sort((a,b)=>a-b).map(i => insights[i]);
    const reportName = reportTypes.find(r => r.id === selectedReport)?.name || 'Report';
    const generatedAt = new Date();
    
    // Build comprehensive report content with AI data
    const header = `${reportName} (Period: ${dateRange})\nGenerated: ${generatedAt.toLocaleString()}\n`;
    const separator = '\n------------------------------\n';
    const aiDataSection = aiData ? `\nLIVE AI DATA:\n- Total Vehicles: ${aiData.totalVehicles}\n- System Efficiency: ${aiData.systemEfficiency}%\n- Active Cameras: ${aiData.activeCameras}/${aiData.totalCameras}\n- Congestion Level: ${aiData.overallCongestion}\n- Incidents: ${aiData.totalIncidents}\n- Environmental Savings: ${aiData.environmentalSavings.totalCo2Reduction}kg CO2, ${aiData.environmentalSavings.totalFuelSaved}L fuel\n` : '';
    const body = `Key Insights (${selectedTexts.length}):\n- ${selectedTexts.join('\n- ')}${aiDataSection}`;
    const content = header + separator + body + '\n';

    // Trigger download
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportName.toLowerCase().replace(/\s+/g, '_')}_${dateRange}_ai_generated.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    // Append to recent reports as completed
    const type = selectedReport;
    const nameMap: Record<string, string> = {
      summary: 'Executive Summary',
      traffic: 'Traffic Analysis',
      signals: 'Signal Performance',
      incidents: 'Incident Report',
      efficiency: 'System Efficiency'
    };
    const namePrefix = nameMap[type] || 'Report';
    const prettyDate = generatedAt.toISOString().slice(0,10);
    const sizeKb = 500 + Math.floor(Math.random() * 3500);
    const size = sizeKb >= 1000 ? `${(sizeKb/1000).toFixed(1)} MB` : `${sizeKb} KB`;

    const newReport = {
      name: `${namePrefix} - ${dateRange.toUpperCase()} (AI Generated)`,
      date: prettyDate,
      type,
      size,
      status: 'completed' as const
    };

    setRecentReports(prev => [newReport, ...prev]);
  };

  const handleOpenCalendar = () => {
    const next = prompt('Enter a date range: day | week | month | quarter | year', dateRange);
    if (next && ['day','week','month','quarter','year'].includes(next)) {
      setDateRange(next);
    }
  };

  const handleToggleFilter = () => {
    setShowOnlyCompleted(prev => !prev);
  };

  const handleShareAll = async () => {
    const text = `Traffic Reports (${new Date().toLocaleDateString()})`;
    const url = location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Traffic Reports', text, url });
      } catch (_) {}
    } else {
      try {
        await navigator.clipboard.writeText(url);
        alert('Link copied to clipboard');
      } catch (_) {
        alert('Unable to share. Copy this link: ' + url);
      }
    }
  };

  const handleDownload = (name: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = name.replace(/\s+/g, '_').toLowerCase() + '.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handlePrint = (title: string, body: string) => {
    const w = window.open('', '_blank');
    if (!w) return;
    w.document.write(`<!doctype html><html><head><title>${title}</title></head><body><pre style="font-family: system-ui, sans-serif; white-space: pre-wrap;">${body}</pre></body></html>`);
    w.document.close();
    w.focus();
    w.print();
  };

  const handleShareOne = async (name: string) => {
    const url = location.href + '#report=' + encodeURIComponent(name);
    if (navigator.share) {
      try {
        await navigator.share({ title: name, url });
      } catch (_) {}
    } else {
      try {
        await navigator.clipboard.writeText(url);
        alert('Report link copied to clipboard');
      } catch (_) {
        alert('Unable to share. Copy this link: ' + url);
      }
    }
  };

  const handleUseTemplate = (templateName: string) => {
    const map: Record<string, string> = {
      'Executive Dashboard': 'summary',
      'Technical Analysis': 'traffic',
      'Public Summary': 'efficiency',
      'Incident Report': 'incidents',
      'Performance Audit': 'efficiency',
      'Maintenance Report': 'signals',
      'Traffic Flow Analysis': 'traffic',
      'AI Performance Report': 'efficiency',
      'Environmental Impact': 'summary'
    };
    const target = map[templateName];
    if (target) setSelectedReport(target);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Report Generation */}
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Generate Reports</h3>
            <p className="text-sm text-gray-600">Create customized traffic management reports</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Report Configuration */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Report Type</label>
              <div className="space-y-2">
                {reportTypes.map((report) => (
                  <label key={report.id} className="flex items-start space-x-3 p-3 bg-white/30 rounded-lg hover:bg-white/40 transition-colors cursor-pointer">
                    <input
                      type="radio"
                      name="reportType"
                      value={report.id}
                      checked={selectedReport === report.id}
                      onChange={(e) => setSelectedReport(e.target.value)}
                      className="mt-1"
                    />
                    <div>
                      <div className="font-medium text-gray-900">{report.name}</div>
                      <div className="text-sm text-gray-600">{report.description}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Date Range</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full p-3 bg-white/30 border border-white/40 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="day">Last 24 Hours</option>
                <option value="week">Last Week</option>
                <option value="month">Last Month</option>
                <option value="quarter">Last Quarter</option>
                <option value="year">Last Year</option>
              </select>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleGenerateReport}
                className="flex-1 flex items-center justify-center space-x-2 px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
              >
                <FileText className="w-4 h-4" />
                <span>Generate Report</span>
              </button>
              <button onClick={handleOpenCalendar} className="px-4 py-3 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors">
                <Calendar className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Report Preview */}
          <div className="bg-white/30 rounded-xl p-6">
            <h4 className="font-medium text-gray-900 mb-4">Report Preview</h4>
            <div className="bg-white rounded-lg p-6 shadow-lg">
              <div className="border-b pb-4 mb-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {reportTypes.find(r => r.id === selectedReport)?.name}
                    </h2>
                    <p className="text-sm text-gray-600">Generated on {new Date().toLocaleDateString()}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">Period</div>
                    <div className="font-medium">{dateRange.charAt(0).toUpperCase() + dateRange.slice(1)}</div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Total Vehicles</div>
                    <div className="text-xl font-bold text-blue-600">
                      {aiData ? aiData.totalVehicles.toLocaleString() : '24,892'}
                    </div>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <div className="text-sm text-gray-600">Efficiency</div>
                    <div className="text-xl font-bold text-green-600">
                      {aiData ? `${aiData.systemEfficiency}%` : '94.2%'}
                    </div>
                  </div>
                </div>
                
                {aiData && (
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-orange-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">Active Cameras</div>
                      <div className="text-lg font-bold text-orange-600">
                        {aiData.activeCameras}/{aiData.totalCameras}
                      </div>
                    </div>
                    <div className="bg-red-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">Incidents</div>
                      <div className="text-lg font-bold text-red-600">{aiData.totalIncidents}</div>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-lg">
                      <div className="text-sm text-gray-600">Congestion</div>
                      <div className="text-lg font-bold text-purple-600 capitalize">
                        {aiData.overallCongestion}
                      </div>
                    </div>
                  </div>
                )}

              <div className="space-y-2">
                <h5 className="font-medium text-gray-900">Key Insights</h5>
                <ul className="text-sm text-gray-700 space-y-1">
                  {insights.map((point, idx) => (
                    <li key={idx} className="flex items-start space-x-2">
                      <input
                        type="checkbox"
                        className="mt-0.5"
                        checked={selectedInsights.includes(idx)}
                        onChange={(e) => {
                          setSelectedInsights(prev =>
                            e.target.checked ? [...prev, idx] : prev.filter(i => i !== idx)
                          );
                        }}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Reports */}
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Recent Reports</h3>
            <p className="text-sm text-gray-600">Download and share previous reports</p>
          </div>
          <div className="flex space-x-2">
            <button onClick={handleToggleFilter} className="p-2 bg-white/30 hover:bg-white/40 rounded-lg transition-colors" title="Toggle completed filter">
              <Filter className="w-4 h-4 text-gray-700" />
            </button>
            <button onClick={handleShareAll} className="p-2 bg-white/30 hover:bg-white/40 rounded-lg transition-colors">
              <Share2 className="w-4 h-4 text-gray-700" />
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {recentReports
            .filter(r => (showOnlyCompleted ? r.status === 'completed' : true))
            .map((report, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-white/30 rounded-xl hover:bg-white/40 transition-colors">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-100 text-blue-600 rounded-lg">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-medium text-gray-900">{report.name}</div>
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <span>{report.date}</span>
                    <span>•</span>
                    <span>{report.size}</span>
                    <span>•</span>
                    <span className={`px-2 py-0.5 rounded-full text-xs ${
                      report.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {report.status}
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                {report.status === 'completed' && (
                  <>
                    <button onClick={() => handlePrint(report.name, `${report.name} (\`${report.type}\`)\nDate: ${report.date}\nSize: ${report.size}`)} className="p-2 text-gray-600 hover:text-gray-900 hover:bg-white/20 rounded-lg transition-colors">
                      <Printer className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleShareOne(report.name)} className="p-2 text-gray-600 hover:text-gray-900 hover:bg-white/20 rounded-lg transition-colors">
                      <Share2 className="w-4 h-4" />
                    </button>
                    <button onClick={() => handleDownload(report.name, `${report.name} (type: ${report.type})\nGenerated: ${report.date}\nSize: ${report.size}`)} className="flex items-center space-x-1 px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors">
                      <Download className="w-4 h-4" />
                      <span>Download</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Report Templates */}
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Report Templates</h3>
            <p className="text-sm text-gray-600">Pre-configured report formats for different audiences and use cases</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { 
              name: 'Executive Dashboard', 
              audience: 'City Officials', 
              frequency: 'Weekly',
              description: 'High-level overview with key metrics and trends',
              icon: '📊',
              color: 'blue'
            },
            { 
              name: 'Technical Analysis', 
              audience: 'Engineers', 
              frequency: 'Daily',
              description: 'Detailed technical metrics and system performance',
              icon: '⚙️',
              color: 'green'
            },
            { 
              name: 'Public Summary', 
              audience: 'Citizens', 
              frequency: 'Monthly',
              description: 'User-friendly summary for public consumption',
              icon: '👥',
              color: 'purple'
            },
            { 
              name: 'Incident Report', 
              audience: 'Emergency Services', 
              frequency: 'As Needed',
              description: 'Detailed incident analysis and response metrics',
              icon: '🚨',
              color: 'red'
            },
            { 
              name: 'Performance Audit', 
              audience: 'Auditors', 
              frequency: 'Quarterly',
              description: 'Comprehensive system audit and compliance report',
              icon: '📋',
              color: 'orange'
            },
            { 
              name: 'Maintenance Report', 
              audience: 'Maintenance Team', 
              frequency: 'Weekly',
              description: 'Equipment status and maintenance recommendations',
              icon: '🔧',
              color: 'gray'
            },
            { 
              name: 'Traffic Flow Analysis', 
              audience: 'Traffic Engineers', 
              frequency: 'Daily',
              description: 'Detailed traffic patterns and optimization suggestions',
              icon: '🚦',
              color: 'indigo'
            },
            { 
              name: 'AI Performance Report', 
              audience: 'Data Scientists', 
              frequency: 'Weekly',
              description: 'AI model performance and accuracy metrics',
              icon: '🤖',
              color: 'pink'
            },
            { 
              name: 'Environmental Impact', 
              audience: 'Environmental Team', 
              frequency: 'Monthly',
              description: 'Environmental metrics and sustainability impact',
              icon: '🌱',
              color: 'emerald'
            }
          ].map((template, index) => (
            <div key={index} className="p-6 bg-white/30 rounded-xl hover:bg-white/40 transition-all duration-300 cursor-pointer group border border-white/20 hover:border-white/40">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{template.icon}</div>
                  <div>
                    <div className="font-semibold text-gray-900 text-lg">{template.name}</div>
                    <div className="text-sm text-gray-600">For {template.audience}</div>
                  </div>
                </div>
                <div className={`px-2 py-1 rounded-full text-xs font-medium bg-${template.color}-100 text-${template.color}-700`}>
                  {template.frequency}
                </div>
              </div>
              
              <div className="text-sm text-gray-700 mb-4 leading-relaxed">
                {template.description}
              </div>
              
              <div className="flex space-x-2">
                <button 
                  onClick={() => handleUseTemplate(template.name)} 
                  className={`flex-1 px-4 py-2 bg-${template.color}-500 hover:bg-${template.color}-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center space-x-2`}
                >
                  <FileText className="w-4 h-4" />
                  <span>Use Template</span>
                </button>
                <button 
                  onClick={() => {
                    const content = `${template.name}\n\nAudience: ${template.audience}\nFrequency: ${template.frequency}\n\nDescription: ${template.description}\n\nGenerated: ${new Date().toLocaleString()}`;
                    handleDownload(template.name, content);
                  }}
                  className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center"
                >
                  <Download className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => {
                    const content = `${template.name}\n\nAudience: ${template.audience}\nFrequency: ${template.frequency}\n\nDescription: ${template.description}\n\nGenerated: ${new Date().toLocaleString()}`;
                    handlePrint(template.name, content);
                  }}
                  className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg font-medium transition-colors flex items-center justify-center"
                >
                  <Printer className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}