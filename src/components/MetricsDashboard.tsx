import React, { useState, useEffect } from 'react';
import { Activity, Cpu, HardDrive, Users, DollarSign, AlertTriangle, TrendingUp, Clock } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Area, AreaChart } from 'recharts';

interface MetricData {
  timestamp: string;
  cpu: number;
  memory: number;
  requests: number;
  cost: number;
  errors: number;
}

interface AlertData {
  id: number;
  type: 'warning' | 'critical' | 'info';
  message: string;
  timestamp: string;
}

const MetricsDashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'1h' | '24h' | '7d' | '30d'>('24h');
  const [metrics, setMetrics] = useState<MetricData[]>([]);
  const [alerts, setAlerts] = useState<AlertData[]>([]);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    generateInitialData();
    if (isLive) {
      const interval = setInterval(() => {
        updateMetrics();
      }, 2000);
      return () => clearInterval(interval);
    }
  }, [timeRange, isLive]);

  const generateInitialData = () => {
    const dataPoints = timeRange === '1h' ? 60 : timeRange === '24h' ? 24 : timeRange === '7d' ? 7 : 30;
    const newMetrics: MetricData[] = [];
    
    for (let i = 0; i < dataPoints; i++) {
      const timestamp = new Date(Date.now() - (dataPoints - i) * (timeRange === '1h' ? 60000 : timeRange === '24h' ? 3600000 : timeRange === '7d' ? 86400000 : 2592000000));
      newMetrics.push({
        timestamp: timeRange === '1h' ? timestamp.toLocaleTimeString() : timeRange === '24h' ? timestamp.getHours() + ':00' : timestamp.toLocaleDateString(),
        cpu: Math.random() * 40 + 30,
        memory: Math.random() * 30 + 40,
        requests: Math.floor(Math.random() * 500 + 200),
        cost: Math.random() * 50 + 10,
        errors: Math.floor(Math.random() * 10)
      });
    }
    setMetrics(newMetrics);
    generateAlerts();
  };

  const updateMetrics = () => {
    const newMetric: MetricData = {
      timestamp: new Date().toLocaleTimeString(),
      cpu: Math.random() * 40 + 30,
      memory: Math.random() * 30 + 40,
      requests: Math.floor(Math.random() * 500 + 200),
      cost: Math.random() * 50 + 10,
      errors: Math.floor(Math.random() * 10)
    };
    
    setMetrics(prev => [...prev.slice(-19), newMetric]);
    
    // Randomly generate alerts
    if (Math.random() > 0.8) {
      const newAlert: AlertData = {
        id: Date.now(),
        type: Math.random() > 0.7 ? 'critical' : Math.random() > 0.5 ? 'warning' : 'info',
        message: generateAlertMessage(),
        timestamp: new Date().toLocaleTimeString()
      };
      setAlerts(prev => [newAlert, ...prev.slice(0, 4)]);
    }
  };

  const generateAlerts = () => {
    const alertMessages = [
      { type: 'warning' as const, message: 'High CPU usage detected on server-3' },
      { type: 'info' as const, message: 'Auto-scaling event: Added 2 new instances' },
      { type: 'critical' as const, message: 'Memory usage exceeded 90% threshold' },
      { type: 'warning' as const, message: 'Increased error rate in API endpoints' },
      { type: 'info' as const, message: 'Database backup completed successfully' }
    ];
    
    const initialAlerts: AlertData[] = alertMessages.map((alert, index) => ({
      id: index,
      type: alert.type,
      message: alert.message,
      timestamp: new Date(Date.now() - index * 300000).toLocaleTimeString()
    }));
    
    setAlerts(initialAlerts);
  };

  const generateAlertMessage = () => {
    const messages = [
      'High CPU usage detected',
      'Memory threshold exceeded',
      'Auto-scaling triggered',
      'Database connection pool full',
      'API response time increased',
      'New deployment detected'
    ];
    return messages[Math.floor(Math.random() * messages.length)];
  };

  const currentMetrics = metrics[metrics.length - 1] || {
    cpu: 0, memory: 0, requests: 0, cost: 0, errors: 0
  };

  const costData = [
    { name: 'Compute', value: 45, color: '#3b82f6' },
    { name: 'Storage', value: 20, color: '#10b981' },
    { name: 'Network', value: 15, color: '#f59e0b' },
    { name: 'Database', value: 12, color: '#8b5cf6' },
    { name: 'Other', value: 8, color: '#6b7280' }
  ];

  const performanceData = metrics.map(m => ({
    time: m.timestamp,
    responseTime: Math.random() * 100 + 50,
    throughput: Math.random() * 1000 + 500
  }));

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-bold text-gray-900">Performance Metrics Dashboard</h2>
          <div className="flex items-center space-x-4">
            <div className="flex bg-gray-100 rounded-lg p-1">
              {(['1h', '24h', '7d', '30d'] as const).map((range) => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-4 py-2 rounded-md transition-colors ${
                    timeRange === range
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
            <button
              onClick={() => setIsLive(!isLive)}
              className={`flex items-center px-4 py-2 rounded-lg ${
                isLive
                  ? 'bg-red-600 text-white hover:bg-red-700'
                  : 'bg-green-600 text-white hover:bg-green-700'
              }`}
            >
              <Activity className={`h-4 w-4 mr-2 ${isLive ? 'animate-pulse' : ''}`} />
              {isLive ? 'Live' : 'Start Live'}
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-600">CPU Usage</p>
                <p className="text-2xl font-bold text-gray-900">{currentMetrics.cpu.toFixed(1)}%</p>
              </div>
              <Cpu className="h-8 w-8 text-blue-600" />
            </div>
            <div className="mt-2">
              <div className="w-full bg-blue-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${currentMetrics.cpu}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-600">Memory Usage</p>
                <p className="text-2xl font-bold text-gray-900">{currentMetrics.memory.toFixed(1)}%</p>
              </div>
              <HardDrive className="h-8 w-8 text-green-600" />
            </div>
            <div className="mt-2">
              <div className="w-full bg-green-200 rounded-full h-2">
                <div
                  className="bg-green-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${currentMetrics.memory}%` }}
                />
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-600">Requests/sec</p>
                <p className="text-2xl font-bold text-gray-900">{currentMetrics.requests}</p>
              </div>
              <Users className="h-8 w-8 text-purple-600" />
            </div>
            <div className="mt-2">
              <p className="text-xs text-gray-600">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +12% from last hour
              </p>
            </div>
          </div>

          <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-yellow-600">Cost/Hour</p>
                <p className="text-2xl font-bold text-gray-900">${currentMetrics.cost.toFixed(2)}</p>
              </div>
              <DollarSign className="h-8 w-8 text-yellow-600" />
            </div>
            <div className="mt-2">
              <p className="text-xs text-gray-600">
                <TrendingUp className="inline h-3 w-3 mr-1" />
                +5% from yesterday
              </p>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Resource Usage Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={metrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="timestamp" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="cpu" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                <Area type="monotone" dataKey="memory" stroke="#10b981" fill="#10b981" fillOpacity={0.3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Request Volume & Errors</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={metrics}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="timestamp" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="requests" stroke="#8b5cf6" strokeWidth={2} />
                <Line type="monotone" dataKey="errors" stroke="#ef4444" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Cost Breakdown */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6">Cost Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={costData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {costData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-xl shadow-lg p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
            <AlertTriangle className="h-6 w-6 text-yellow-600 mr-2" />
            Recent Alerts
          </h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {alerts.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No alerts at this time</p>
            ) : (
              alerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`p-4 rounded-lg border-l-4 ${
                    alert.type === 'critical'
                      ? 'bg-red-50 border-red-600'
                      : alert.type === 'warning'
                      ? 'bg-yellow-50 border-yellow-600'
                      : 'bg-blue-50 border-blue-600'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className={`font-medium ${
                        alert.type === 'critical'
                          ? 'text-red-800'
                          : alert.type === 'warning'
                          ? 'text-yellow-800'
                          : 'text-blue-800'
                      }`}>
                        {alert.message}
                      </p>
                      <p className="text-sm text-gray-600 mt-1 flex items-center">
                        <Clock className="h-3 w-3 mr-1" />
                        {alert.timestamp}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h3 className="text-xl font-bold text-gray-900 mb-6">Performance Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-3">Scaling Efficiency</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Scale-up Time</span>
                <span className="text-sm font-medium">2.3s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Scale-down Time</span>
                <span className="text-sm font-medium">1.8s</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Efficiency Score</span>
                <span className="text-sm font-medium text-green-600">94%</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-3">Resource Optimization</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">CPU Utilization</span>
                <span className="text-sm font-medium">Optimal</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Memory Usage</span>
                <span className="text-sm font-medium text-yellow-600">High</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Network I/O</span>
                <span className="text-sm font-medium">Normal</span>
              </div>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-6">
            <h4 className="font-semibold text-gray-900 mb-3">Cost Metrics</h4>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Daily Average</span>
                <span className="text-sm font-medium">$284.50</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Monthly Projection</span>
                <span className="text-sm font-medium">$8,535</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Cost Savings</span>
                <span className="text-sm font-medium text-green-600">23%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsDashboard;
