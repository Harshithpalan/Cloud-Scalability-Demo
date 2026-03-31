import React, { useState } from 'react';
import { Cloud, Server, Activity, Zap, Database, Globe, BarChart3, Layers } from 'lucide-react';
import ScalingDemo from './components/ScalingDemo';
import CloudPlatforms from './components/CloudPlatforms';
import MetricsDashboard from './components/MetricsDashboard';

function App() {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Cloud },
    { id: 'scaling-demo', label: 'Scaling Demo', icon: Activity },
    { id: 'platforms', label: 'Cloud Platforms', icon: Server },
    { id: 'metrics', label: 'Metrics', icon: BarChart3 },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Cloud className="h-8 w-8 text-blue-600 mr-3" />
              <h1 className="text-2xl font-bold text-gray-900">Cloud Scalability Demo</h1>
            </div>
            <div className="flex space-x-4">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center px-4 py-2 rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-600 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="h-4 w-4 mr-2" />
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Understanding Cloud Scalability</h2>
              <p className="text-lg text-gray-600 mb-6">
                Cloud scalability is the ability of a system to handle a growing amount of work by adding resources
                to the system. In cloud computing, this means dynamically adjusting computing resources based on demand.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="bg-blue-50 rounded-lg p-6">
                  <Zap className="h-10 w-10 text-blue-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Vertical Scaling</h3>
                  <p className="text-gray-600">
                    Increasing the capacity of existing resources (CPU, RAM, storage) within the same server.
                  </p>
                </div>
                
                <div className="bg-green-50 rounded-lg p-6">
                  <Layers className="h-10 w-10 text-green-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Horizontal Scaling</h3>
                  <p className="text-gray-600">
                    Adding more machines to your pool of resources to distribute load across multiple servers.
                  </p>
                </div>
                
                <div className="bg-purple-50 rounded-lg p-6">
                  <Activity className="h-10 w-10 text-purple-600 mb-4" />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Auto Scaling</h3>
                  <p className="text-gray-600">
                    Automatically adjusting resources based on predefined metrics and thresholds.
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Benefits of Cloud Scalability</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex items-start space-x-4">
                  <Database className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Cost Efficiency</h4>
                    <p className="text-gray-600">Pay only for resources you use, scaling up or down as needed.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Globe className="h-6 w-6 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Global Reach</h4>
                    <p className="text-gray-600">Deploy applications across multiple regions worldwide.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Server className="h-6 w-6 text-purple-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">High Availability</h4>
                    <p className="text-gray-600">Ensure your application remains accessible even during failures.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <Activity className="h-6 w-6 text-orange-600 mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900">Performance</h4>
                    <p className="text-gray-600">Maintain optimal performance during traffic spikes and growth.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'scaling-demo' && <ScalingDemo />}
        {activeTab === 'platforms' && <CloudPlatforms />}
        {activeTab === 'metrics' && <MetricsDashboard />}
      </main>
    </div>
  );
}

export default App;
