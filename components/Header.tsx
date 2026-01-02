
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-blue-200">
            C
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900 leading-tight">软著代码整理工具</h1>
            <p className="text-xs text-gray-500">Soft Copyright Code Extractor v1.0</p>
          </div>
        </div>
        <div className="hidden md:flex space-x-4">
          <a href="https://ai.google.dev/gemini-api/docs/billing" target="_blank" className="text-sm text-gray-600 hover:text-blue-600 transition-colors">软著申办指南</a>
          <span className="text-gray-300">|</span>
          <span className="text-sm font-medium text-green-600">合规性自动校验</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
