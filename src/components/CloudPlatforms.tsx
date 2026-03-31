import React, { useState } from 'react';
import { Server, Cloud, Database, Shield, DollarSign, Zap, Globe, CheckCircle, AlertCircle } from 'lucide-react';

interface Platform {
  name: string;
  icon: React.ReactNode;
  description: string;
  features: string[];
  scalingServices: string[];
  pricing: string;
  useCase: string;
}

const CloudPlatforms: React.FC = () => {
  const [selectedPlatform, setSelectedPlatform] = useState<string>('aws');

  const platforms: Platform[] = [
    {
      name: 'AWS',
      icon: <Cloud className="h-8 w-8 text-orange-500" />,
      description: 'Amazon Web Services - The most comprehensive cloud platform',
      features: [
        'Global infrastructure with 25+ regions',
        '200+ fully featured services',
        'Pay-as-you-go pricing model',
        'Advanced security and compliance'
      ],
      scalingServices: [
        'Auto Scaling Groups',
        'Elastic Load Balancer',
        'EC2 Spot Instances',
        'Lambda (Serverless)',
        'EKS (Kubernetes)',
        'Elastic Beanstalk'
      ],
      pricing: 'Pay-as-you-go with reserved instances and savings plans',
      useCase: 'Enterprise applications, startups, and everything in between'
    },
    {
      name: 'Azure',
      icon: <Cloud className="h-8 w-8 text-blue-600" />,
      description: 'Microsoft Azure - Hybrid cloud and enterprise solutions',
      features: [
        'Hybrid cloud capabilities',
        'Strong Windows integration',
        'AI and machine learning services',
        'Enterprise-grade security'
      ],
      scalingServices: [
        'Virtual Machine Scale Sets',
        'Azure Load Balancer',
        'Azure Functions',
        'Azure Kubernetes Service (AKS)',
        'App Service Plans',
        'Azure Container Instances'
      ],
      pricing: 'Flexible pricing with enterprise agreements',
      useCase: 'Enterprise customers, Windows workloads, hybrid scenarios'
    },
    {
      name: 'GCP',
      icon: <Cloud className="h-8 w-8 text-green-600" />,
      description: 'Google Cloud Platform - Data analytics and machine learning focus',
      features: [
        'Industry-leading data analytics',
        'Advanced AI/ML capabilities',
        'Global fiber network',
        'Sustainable infrastructure'
      ],
      scalingServices: [
        'Managed Instance Groups',
        'Cloud Load Balancing',
        'Cloud Functions',
        'Google Kubernetes Engine (GKE)',
        'Cloud Run',
        'App Engine'
      ],
      pricing: 'Sustained use discounts and committed use discounts',
      useCase: 'Data-intensive applications, AI/ML workloads, containerized apps'
    }
  ];

  const currentPlatform = platforms.find(p => p.name === selectedPlatform) || platforms[0];

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-lg p-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Cloud Platform Comparison</h2>
        
        {/* Platform Selector */}
        <div className="flex flex-wrap gap-4 mb-8">
          {platforms.map((platform) => (
            <button
              key={platform.name}
              onClick={() => setSelectedPlatform(platform.name)}
              className={`flex items-center px-6 py-3 rounded-lg transition-all ${
                selectedPlatform === platform.name
                  ? 'bg-blue-600 text-white shadow-lg transform scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {platform.icon}
              <span className="ml-3 font-semibold">{platform.name}</span>
            </button>
          ))}
        </div>

        {/* Platform Details */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center mb-4">
              {currentPlatform.icon}
              <h3 className="text-2xl font-bold text-gray-900 ml-3">{currentPlatform.name}</h3>
            </div>
            <p className="text-lg text-gray-600 mb-6">{currentPlatform.description}</p>
            
            <div className="space-y-4">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                  Key Features
                </h4>
                <ul className="space-y-2">
                  {currentPlatform.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-blue-600 mr-2">•</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <DollarSign className="h-5 w-5 text-green-600 mr-2" />
                  Pricing Model
                </h4>
                <p className="text-gray-700">{currentPlatform.pricing}</p>
              </div>

              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
                  <Globe className="h-5 w-5 text-blue-600 mr-2" />
                  Best Use Case
                </h4>
                <p className="text-gray-700">{currentPlatform.useCase}</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Zap className="h-5 w-5 text-yellow-600 mr-2" />
              Scaling Services
            </h4>
            <div className="grid grid-cols-1 gap-3">
              {currentPlatform.scalingServices.map((service, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4 border-l-4 border-blue-600">
                  <h5 className="font-semibold text-gray-900">{service}</h5>
                  <p className="text-sm text-gray-600 mt-1">
                    {getServiceDescription(currentPlatform.name, service)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Scaling Strategies by Platform</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-orange-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">AWS Scaling</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Use Auto Scaling Groups for EC2</li>
              <li>• Lambda for serverless scaling</li>
              <li>• ECS/EKS for container orchestration</li>
              <li>• Application Load Balancer for distribution</li>
              <li>• CloudWatch for monitoring and triggers</li>
            </ul>
          </div>
          <div className="bg-blue-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">Azure Scaling</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• VM Scale Sets for VM scaling</li>
              <li>• Azure Functions for serverless</li>
              <li>• AKS for Kubernetes management</li>
              <li>• Application Gateway for load balancing</li>
              <li>• Azure Monitor for metrics</li>
            </ul>
          </div>
          <div className="bg-green-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-3">GCP Scaling</h4>
            <ul className="space-y-2 text-sm text-gray-700">
              <li>• Managed Instance Groups for VMs</li>
              <li>• Cloud Functions for event-driven</li>
              <li>• GKE for container orchestration</li>
              <li>• Cloud Load Balancing for traffic</li>
              <li>• Cloud Monitoring for observability</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Choosing the Right Platform</h3>
        <div className="space-y-6">
          <div className="border-l-4 border-yellow-500 pl-4">
            <h4 className="text-lg font-semibold text-gray-900 mb-2 flex items-center">
              <AlertCircle className="h-5 w-5 text-yellow-600 mr-2" />
              Considerations for Selection
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
              <div>
                <h5 className="font-semibold text-gray-900 mb-2">Technical Factors</h5>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Existing technology stack</li>
                  <li>• Required services and features</li>
                  <li>• Performance requirements</li>
                  <li>• Compliance and regulations</li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold text-gray-900 mb-2">Business Factors</h5>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Budget and pricing model</li>
                  <li>• Team expertise and training</li>
                  <li>• Long-term scalability needs</li>
                  <li>• Vendor lock-in concerns</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-6">
            <h4 className="text-lg font-semibold text-gray-900 mb-3 flex items-center">
              <Shield className="h-5 w-5 text-blue-600 mr-2" />
              Multi-Cloud Strategy
            </h4>
            <p className="text-gray-700 mb-3">
              Many organizations adopt a multi-cloud approach to avoid vendor lock-in and optimize for specific workloads:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 mb-2">Best-of-Breed</h5>
                <p className="text-sm text-gray-600">Choose the best service from each platform for specific needs</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 mb-2">Risk Mitigation</h5>
                <p className="text-sm text-gray-600">Reduce dependency on a single vendor</p>
              </div>
              <div className="bg-white rounded-lg p-4">
                <h5 className="font-semibold text-gray-900 mb-2">Cost Optimization</h5>
                <p className="text-sm text-gray-600">Leverage competitive pricing across platforms</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function getServiceDescription(platform: string, service: string): string {
  const descriptions: Record<string, Record<string, string>> = {
    AWS: {
      'Auto Scaling Groups': 'Automatically add or remove EC2 instances based on demand',
      'Elastic Load Balancer': 'Distribute incoming traffic across multiple targets',
      'EC2 Spot Instances': 'Unused EC2 capacity at reduced cost',
      'Lambda (Serverless)': 'Run code without provisioning servers',
      'EKS (Kubernetes)': 'Managed Kubernetes service for container orchestration',
      'Elastic Beanstalk': 'Platform as a service for easy deployment'
    },
    Azure: {
      'Virtual Machine Scale Sets': 'Manage and scale up to 1000 VMs',
      'Azure Load Balancer': 'High availability and network performance',
      'Azure Functions': 'Event-driven serverless compute platform',
      'Azure Kubernetes Service (AKS)': 'Managed Kubernetes service',
      'App Service Plans': 'Platform for building and hosting web apps',
      'Azure Container Instances': 'Run containers without server management'
    },
    GCP: {
      'Managed Instance Groups': 'Groups of identical instances for scaling',
      'Cloud Load Balancing': 'Global load balancing for high availability',
      'Cloud Functions': 'Event-driven serverless functions',
      'Google Kubernetes Engine (GKE)': 'Managed Kubernetes service',
      'Cloud Run': 'Serverless container platform',
      'App Engine': 'Platform as a service for web applications'
    }
  };
  
  return descriptions[platform]?.[service] || 'Cloud scaling service for dynamic resource management';
}

export default CloudPlatforms;
