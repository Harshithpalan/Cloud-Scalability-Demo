import React, { useState, useEffect } from 'react';
import { Zap, Layers, Activity, Plus, Minus, Play, Pause, RotateCcw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface ServerInstance {
  id: number;
  cpu: number;
  memory: number;
  status: 'active' | 'idle' | 'scaling';
}

interface MetricData {
  time: string;
  requests: number;
  cpu: number;
  memory: number;
  instances: number;
}

const ScalingDemo: React.FC = () => {
  const [servers, setServers] = useState<ServerInstance[]>([
    { id: 1, cpu: 30, memory: 40, status: 'active' }
  ]);
  const [isSimulating, setIsSimulating] = useState(false);
  const [loadLevel, setLoadLevel] = useState(50);
  const [scalingType, setScalingType] = useState<'horizontal' | 'vertical'>('horizontal');
  const [metrics, setMetrics] = useState<MetricData[]>([]);
  const [autoScaling, setAutoScaling] = useState(false);

  useEffect(() => {
    if (isSimulating) {
      const interval = setInterval(() => {
        simulateLoad();
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [isSimulating, loadLevel, servers, autoScaling]);

  const simulateLoad = () => {
    const newLoad = Math.max(0, Math.min(100, loadLevel + (Math.random() - 0.5) * 20));
    setLoadLevel(newLoad);

    setServers(prevServers => {
      let updatedServers = [...prevServers];
      
      // Update server metrics
      updatedServers = updatedServers.map(server => ({
        ...server,
        cpu: Math.min(100, server.cpu + (Math.random() - 0.5) * 10),
        memory: Math.min(100, server.memory + (Math.random() - 0.5) * 8),
      }));

      // Auto scaling logic
      if (autoScaling) {
        const avgCpu = updatedServers.reduce((sum, s) => sum + s.cpu, 0) / updatedServers.length;
        
        if (avgCpu > 70 && updatedServers.length < 8) {
          // Scale up
          const newServer: ServerInstance = {
            id: Math.max(...updatedServers.map(s => s.id)) + 1,
            cpu: 20,
            memory: 30,
            status: 'scaling'
          };
          updatedServers.push(newServer);
        } else if (avgCpu < 30 && updatedServers.length > 1) {
          // Scale down
          updatedServers = updatedServers.slice(0, -1);
        }
      }

      return updatedServers;
    });

    // Update metrics chart
    const newMetric: MetricData = {
      time: new Date().toLocaleTimeString(),
      requests: Math.floor(newLoad * 10),
      cpu: servers.reduce((sum, s) => sum + s.cpu, 0) / servers.length,
      memory: servers.reduce((sum, s) => sum + s.memory, 0) / servers.length,
      instances: servers.length
    };

    setMetrics(prev => [...prev.slice(-19), newMetric]);
  };

  const addServer = () => {
    const newServer: ServerInstance = {
      id: Math.max(...servers.map(s => s.id), 0) + 1,
      cpu: 20,
      memory: 30,
      status: 'active'
    };
    setServers([...servers, newServer]);
  };

  const removeServer = () => {
    if (servers.length > 1) {
      setServers(servers.slice(0, -1));
    }
  };

  const scaleVertical = () => {
    setServers(servers.map(server => ({
      ...server,
      cpu: Math.min(100, server.cpu + 20),
      memory: Math.min(100, server.memory + 20)
    })));
  };

  const reset = () => {
    setServers([{ id: 1, cpu: 30, memory: 40, status: 'active' }]);
    setLoadLevel(50);
    setMetrics([]);
    setIsSimulating(false);
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Interactive Scaling Demo</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Control Panel */}
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                <Activity className="h-5 w-5 mr-2" />
                Control Panel
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Load Level: {loadLevel.toFixed(0)}%
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={loadLevel}
                    onChange={(e) => setLoadLevel(Number(e.target.value))}
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Scaling Type</label>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setScalingType('horizontal')}
                      className={`flex items-center px-4 py-2 rounded-lg ${
                        scalingType === 'horizontal'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      <Layers className="h-4 w-4 mr-2" />
                      Horizontal
                    </button>
                    <button
                      onClick={() => setScalingType('vertical')}
                      className={`flex items-center px-4 py-2 rounded-lg ${
                        scalingType === 'vertical'
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-200 text-gray-700'
                      }`}
                    >
                      <Zap className="h-4 w-4 mr-2" />
                      Vertical
                    </button>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    id="autoScaling"
                    checked={autoScaling}
                    onChange={(e) => setAutoScaling(e.target.checked)}
                    className="h-4 w-4 text-blue-600 rounded"
                  />
                  <label htmlFor="autoScaling" className="text-sm font-medium text-gray-700">
                    Enable Auto Scaling
                  </label>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => setIsSimulating(!isSimulating)}
                    className={`flex items-center px-4 py-2 rounded-lg ${
                      isSimulating
                        ? 'bg-red-600 text-white hover:bg-red-700'
                        : 'bg-green-600 text-white hover:bg-green-700'
                    }`}
                  >
                    {isSimulating ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                    {isSimulating ? 'Pause' : 'Start'} Simulation
                  </button>
                  <button
                    onClick={reset}
                    className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                  >
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset
                  </button>
                </div>

                {scalingType === 'horizontal' && (
                  <div className="flex space-x-2">
                    <button
                      onClick={addServer}
                      className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      <Plus className="h-4 w-4 mr-2" />
                      Add Server
                    </button>
                    <button
                      onClick={removeServer}
                      disabled={servers.length <= 1}
                      className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                    >
                      <Minus className="h-4 w-4 mr-2" />
                      Remove Server
                    </button>
                  </div>
                )}

                {scalingType === 'vertical' && (
                  <button
                    onClick={scaleVertical}
                    className="flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                  >
                    <Zap className="h-4 w-4 mr-2" />
                    Scale Up Resources
                  </button>
                )}
              </div>
            </div>

            {/* Server Instances */}
            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-3">Server Instances</h4>
              <div className="grid grid-cols-2 gap-3">
                {servers.map((server) => (
                  <div key={server.id} className="bg-gray-50 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium text-gray-900">Server {server.id}</span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        server.status === 'active' ? 'bg-green-100 text-green-800' :
                        server.status === 'scaling' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {server.status}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">CPU:</span>
                        <span className="font-medium">{server.cpu.toFixed(0)}%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Memory:</span>
                        <span className="font-medium">{server.memory.toFixed(0)}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Metrics Chart */}
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Performance Metrics</h3>
            <ResponsiveContainer width="100%" height={400}>
              <AreaChart data={metrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="requests" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Area type="monotone" dataKey="cpu" stroke="#ef4444" fill="#ef4444" fillOpacity={0.3} />
                <Area type="monotone" dataKey="memory" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Scaling Techniques Explained</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="border-l-4 border-blue-600 pl-4">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Horizontal Scaling</h4>
            <p className="text-gray-600 mb-3">
              Add more servers to distribute the load. This is the most common approach in cloud environments.
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              <li>Better fault tolerance</li>
              <li>Near-linear scalability</li>
              <li>Requires load balancing</li>
              <li>More complex to manage</li>
            </ul>
          </div>
          <div className="border-l-4 border-purple-600 pl-4">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">Vertical Scaling</h4>
            <p className="text-gray-600 mb-3">
              Increase resources (CPU, RAM, storage) of existing servers. Simpler but has limits.
            </p>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              <li>Easier to implement</li>
              <li>No application changes needed</li>
              <li>Single point of failure</li>
              <li>Limited by hardware constraints</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScalingDemo;
