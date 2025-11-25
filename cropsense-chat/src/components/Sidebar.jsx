import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, MessageSquare, FileText, BarChart3, Settings, Leaf } from 'lucide-react';

export default function Sidebar() {
  const location = useLocation();
  
  const links = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/chat', icon: MessageSquare, label: 'AI Chat' },
    { path: '/soil-input', icon: FileText, label: 'Soil Analysis' },
    { path: '/results', icon: BarChart3, label: 'Results' }
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-green-600 to-emerald-700 text-white p-6">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-white/20 p-2 rounded-full">
          <Leaf className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-xl font-bold">CropSense</h1>
          <p className="text-xs text-green-100">AI Assistant</p>
        </div>
      </div>

      <nav className="space-y-2">
        {links.map((link) => (
          <Link
            key={link.path}
            to={link.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
              location.pathname === link.path ? 'bg-white/20' : 'hover:bg-white/10'
            }`}
          >
            <link.icon className="w-5 h-5" />
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}