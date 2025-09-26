import { useState, useEffect } from 'react';
import { Settings2 } from 'lucide-react';

export default function SignalControl() {
  const [signals, setSignals] = useState([
    { id: 1, name: 'Main St & 1st Ave', status: 'green', timer: 45, mode: 'auto' },
    { id: 2, name: 'Highway 101 & Oak St', status: 'red', timer: 30, mode: 'auto' },
    { id: 3, name: 'Park Ave & 3rd St', status: 'yellow', timer: 5, mode: 'manual' },
    { id: 4, name: 'Downtown & Market', status: 'green', timer: 35, mode: 'auto' }
  ]);
  const [selectedSignalId, setSelectedSignalId] = useState<number | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setSignals(prevSignals => 
        prevSignals.map(signal => ({
          ...signal,
          timer: signal.timer > 0 ? signal.timer - 1 : 
            signal.status === 'green' ? 30 :
            signal.status === 'yellow' ? 45 : 5
        }))
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleStatusChange = (id: number, newStatus: string) => {
    setSignals(prevSignals =>
      prevSignals.map(signal =>
        signal.id === id
          ? { ...signal, status: newStatus, timer: newStatus === 'green' ? 45 : newStatus === 'yellow' ? 5 : 30 }
          : signal
      )
    );
  };

  const handleModeToggle = (id: number) => {
    setSignals(prevSignals =>
      prevSignals.map(signal =>
        signal.id === id
          ? { ...signal, mode: signal.mode === 'auto' ? 'manual' : 'auto' }
          : signal
      )
    );
  };

  const handleEmergencyOverride = () => {
    // Set all signals to red and manual with a standard timer
    setSignals(prevSignals =>
      prevSignals.map(signal => ({ ...signal, status: 'red', timer: 30, mode: 'manual' }))
    );
  };

  const handleOptimizeAll = () => {
    // Switch all to auto and normalize timers based on current status
    setSignals(prevSignals =>
      prevSignals.map(signal => ({
        ...signal,
        mode: 'auto',
        timer:
          signal.status === 'green' ? 45 :
          signal.status === 'yellow' ? 5 : 30
      }))
    );
  };

  const handleJunctionChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const value = Number(event.target.value);
    setSelectedSignalId(Number.isNaN(value) ? null : value);
    if (!Number.isNaN(value)) {
      // Focus the selected signal by putting it in manual mode, others auto
      setSignals(prevSignals =>
        prevSignals.map(signal =>
          signal.id === value
            ? { ...signal, mode: 'manual' }
            : { ...signal, mode: 'auto' }
        )
      );
    }
  };

  return (
    <div className="p-6">
      <div className="bg-white/20 backdrop-blur-md border border-white/30 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Traffic Signal Control</h3>
            <p className="text-sm text-gray-600">Real-time signal management and override</p>
          </div>
          <div className="flex space-x-2">
            <div className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium">
              <select
                className="px-2 py-1 rounded-lg border border-gray-300 text-gray-700 bg-white focus:outline-none"
                value={selectedSignalId ?? ''}
                onChange={handleJunctionChange}
              >
                <option value="">Junctions List</option>
                {signals.map(signal => (
                  <option key={signal.id} value={signal.id}>{signal.name}</option>
                ))}
              </select>
            </div>
            <div className="flex space-x-2">
              <button onClick={handleEmergencyOverride} className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors">
              Emergency Override
            </button>
              <button onClick={handleOptimizeAll} className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors">
              Optimize All
            </button>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {signals.map((signal) => (
            <div key={signal.id} className="bg-white/30 backdrop-blur-sm border border-white/40 rounded-xl p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h4 className="font-medium text-gray-900">{signal.name}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      signal.mode === 'auto' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'
                    }`}>
                      {signal.mode.toUpperCase()}
                    </span>
                    <span className="text-xs text-gray-500">ID: {signal.id}</span>
                  </div>
                </div>
                <button 
                  onClick={() => handleModeToggle(signal.id)}
                  className="p-2 bg-white/40 hover:bg-white/50 rounded-lg transition-colors"
                >
                  <Settings2 className="w-4 h-4 text-gray-700" />
                </button>
              </div>

              {/* Signal Status Visual */}
              <div className="flex items-center justify-center mb-6">
                <div className="bg-gray-800 rounded-lg p-4 flex flex-col space-y-3">
                  <div className={`w-12 h-12 rounded-full border-4 border-gray-600 flex items-center justify-center ${
                    signal.status === 'red' ? 'bg-red-500 shadow-lg shadow-red-500/50' : 'bg-gray-700'
                  }`}>
                    <div className={`w-8 h-8 rounded-full ${
                      signal.status === 'red' ? 'bg-red-400 animate-pulse' : 'bg-gray-600'
                    }`} />
                  </div>
                  <div className={`w-12 h-12 rounded-full border-4 border-gray-600 flex items-center justify-center ${
                    signal.status === 'yellow' ? 'bg-yellow-500 shadow-lg shadow-yellow-500/50' : 'bg-gray-700'
                  }`}>
                    <div className={`w-8 h-8 rounded-full ${
                      signal.status === 'yellow' ? 'bg-yellow-400 animate-pulse' : 'bg-gray-600'
                    }`} />
                  </div>
                  <div className={`w-12 h-12 rounded-full border-4 border-gray-600 flex items-center justify-center ${
                    signal.status === 'green' ? 'bg-green-500 shadow-lg shadow-green-500/50' : 'bg-gray-700'
                  }`}>
                    <div className={`w-8 h-8 rounded-full ${
                      signal.status === 'green' ? 'bg-green-400 animate-pulse' : 'bg-gray-600'
                    }`} />
                  </div>
                </div>
                
                <div className="ml-6 text-center">
                  <div className="text-3xl font-bold text-gray-900 mb-2">{signal.timer}s</div>
                  <div className={`text-sm font-medium ${
                    signal.status === 'red' ? 'text-red-600' :
                    signal.status === 'yellow' ? 'text-yellow-600' : 'text-green-600'
                  }`}>
                    {signal.status.toUpperCase()}
                  </div>
                </div>
              </div>

              {/* Manual Controls */}
              {signal.mode === 'manual' && (
                <div className="space-y-3">
                  <div className="flex space-x-2">
                    <button 
                      onClick={() => handleStatusChange(signal.id, 'red')}
                      className={`flex-1 py-2 px-3 rounded-lg font-medium transition-all ${
                        signal.status === 'red' 
                          ? 'bg-red-500 text-white shadow-lg shadow-red-500/25' 
                          : 'bg-red-100 text-red-700 hover:bg-red-200'
                      }`}
                    >
                      Red
                    </button>
                    <button 
                      onClick={() => handleStatusChange(signal.id, 'yellow')}
                      className={`flex-1 py-2 px-3 rounded-lg font-medium transition-all ${
                        signal.status === 'yellow' 
                          ? 'bg-yellow-500 text-white shadow-lg shadow-yellow-500/25' 
                          : 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200'
                      }`}
                    >
                      Yellow
                    </button>
                    <button 
                      onClick={() => handleStatusChange(signal.id, 'green')}
                      className={`flex-1 py-2 px-3 rounded-lg font-medium transition-all ${
                        signal.status === 'green' 
                          ? 'bg-green-500 text-white shadow-lg shadow-green-500/25' 
                          : 'bg-green-100 text-green-700 hover:bg-green-200'
                      }`}
                    >
                      Green
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}