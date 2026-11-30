import React from 'react';
import { Home, Compass, QrCode, Clock, User, ShieldCheck } from 'lucide-react';

export const BottomNav = ({ activeTab, onTabChange, onScanClick }) => {
  return (
    <div className="absolute bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#e8eaed] px-3 py-2 flex items-center justify-around shadow-lg">
      
      {/* Home Tab */}
      <button
        onClick={() => onTabChange('home')}
        className={`flex flex-col items-center py-1 px-3 rounded-2xl transition-all focus:outline-none ${
          activeTab === 'home'
            ? 'text-[#1a73e8]'
            : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        <div className={`p-1 rounded-full ${activeTab === 'home' ? 'bg-[#e8f0fe]' : ''}`}>
          <Home className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className={`text-[10px] mt-0.5 ${activeTab === 'home' ? 'font-bold' : 'font-medium'}`}>
          Home
        </span>
      </button>

      {/* Explore Tab */}
      <button
        onClick={() => onTabChange('explore')}
        className={`flex flex-col items-center py-1 px-3 rounded-2xl transition-all focus:outline-none ${
          activeTab === 'explore'
            ? 'text-[#1a73e8]'
            : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        <div className={`p-1 rounded-full ${activeTab === 'explore' ? 'bg-[#e8f0fe]' : ''}`}>
          <Compass className="w-5 h-5 stroke-[2]" />
        </div>
        <span className={`text-[10px] mt-0.5 ${activeTab === 'explore' ? 'font-bold' : 'font-medium'}`}>
          Explore
        </span>
      </button>

      {/* Central Scan QR Floating Button */}
      <div className="-mt-5">
        <button
          onClick={onScanClick}
          className="w-13 h-13 rounded-full bg-[#1a73e8] hover:bg-[#174ea6] text-white flex items-center justify-center shadow-lg shadow-[#1a73e8]/35 transition-all transform active:scale-95 focus:outline-none ring-4 ring-white"
          title="Scan any QR code"
        >
          <QrCode className="w-6 h-6 stroke-[2.5]" />
        </button>
      </div>

      {/* Transaction History Tab */}
      <button
        onClick={() => onTabChange('history')}
        className={`flex flex-col items-center py-1 px-3 rounded-2xl transition-all focus:outline-none ${
          activeTab === 'history'
            ? 'text-[#1a73e8]'
            : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        <div className={`p-1 rounded-full ${activeTab === 'history' ? 'bg-[#e8f0fe]' : ''}`}>
          <Clock className="w-5 h-5 stroke-[2.2]" />
        </div>
        <span className={`text-[10px] mt-0.5 ${activeTab === 'history' ? 'font-bold' : 'font-medium'}`}>
          History
        </span>
      </button>

      {/* Manage / Profile Tab */}
      <button
        onClick={() => onTabChange('profile')}
        className={`flex flex-col items-center py-1 px-3 rounded-2xl transition-all focus:outline-none ${
          activeTab === 'profile'
            ? 'text-[#1a73e8]'
            : 'text-gray-500 hover:text-gray-900'
        }`}
      >
        <div className={`p-1 rounded-full ${activeTab === 'profile' ? 'bg-[#e8f0fe]' : ''}`}>
          <User className="w-5 h-5 stroke-[2]" />
        </div>
        <span className={`text-[10px] mt-0.5 ${activeTab === 'profile' ? 'font-bold' : 'font-medium'}`}>
          Profile
        </span>
      </button>

    </div>
  );
};
