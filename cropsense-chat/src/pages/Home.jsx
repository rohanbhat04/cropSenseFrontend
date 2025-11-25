import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, FileText, BarChart3 } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  const features = [
    {
      icon: MessageSquare,
      title: 'AI Chat Assistant',
      description: 'Get instant answers about crops and farming',
      path: '/chat',
      color: 'green',
    },
    {
      icon: FileText,
      title: 'Soil Analysis',
      description: 'Upload reports or enter data manually',
      path: '/soil-input',
      color: 'blue',
    },
    {
      icon: BarChart3,
      title: 'View Results',
      description: 'Get personalized crop recommendations',
      path: '/results',
      color: 'purple',
    },
  ];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold text-gray-800 mb-3">Welcome to CropSense</h1>
      <p className="text-gray-600 text-lg mb-12">Your intelligent agricultural assistant</p>

      <div className="grid md:grid-cols-3 gap-6">
        {features.map((feature) => (
          <div
            key={feature.path}
            onClick={() => navigate(feature.path)}
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer border-2 border-transparent hover:border-green-500"
          >
            <div className={`bg-${feature.color}-100 w-12 h-12 rounded-full flex items-center justify-center mb-4`}>
              <feature.icon className={`w-6 h-6 text-${feature.color}-600`} />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}