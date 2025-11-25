import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Chat from './pages/Chat';
import SoilInput from './pages/SoilInput';
import Results from './pages/Results';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gradient-to-br from-green-50 to-emerald-50">
        <Sidebar />
        <div className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/soil-input" element={<SoilInput />} />
            <Route path="/results" element={<Results />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}