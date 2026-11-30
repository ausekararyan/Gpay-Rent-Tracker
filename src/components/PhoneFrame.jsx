import React from 'react';
import { Smartphone, Monitor } from 'lucide-react';

export const PhoneFrame = ({ 
  children, 
  isDeviceMode, 
  setIsDeviceMode,
  currentScreen,
  onSwitchScreen,
  isDarkScreen = false
}) => {
  return (
    <div className={`min-h-screen ${isDarkScreen ? 'bg-[#05070a]' : 'bg-[#edf2fa]'} flex flex-col items-center justify-center p-0 sm:p-4 md:p-6 font-sans transition-colors duration-500`}>
      
      {/* Top floating navigation bar for desktop reviewers */}
      <div className={`hidden sm:flex items-center space-x-3 mb-3 ${isDarkScreen ? 'bg-[#161a22]/90 border-white/10 text-gray-300' : 'bg-white/90 border-[#e0e2ec] text-[#444746]'} backdrop-blur-md px-4 py-2 rounded-full border text-xs shadow-sm transition-colors`}>
        <div className="flex items-center space-x-1.5 bg-[#f0f4f9] p-0.5 rounded-full border border-[#e0e2ec]">
          <button
            onClick={() => onSwitchScreen?.('home')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
              currentScreen === 'home'
                ? 'bg-[#0b57d0] text-white shadow-xs'
                : 'text-[#444746] hover:text-[#1f1f1f]'
            }`}
          >
            🏠 Home Feed
          </button>
          <button
            onClick={() => onSwitchScreen?.('history')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
              currentScreen === 'history'
                ? 'bg-[#0b57d0] text-white shadow-xs'
                : 'text-[#444746] hover:text-[#1f1f1f]'
            }`}
          >
            Transaction History • Gen AI
          </button>
        </div>

        <span className={isDarkScreen ? 'text-gray-600' : 'text-[#c4c7c5]'}>|</span>
        
        <button
          onClick={() => setIsDeviceMode(!isDeviceMode)}
          className={`flex items-center space-x-1 ${isDarkScreen ? 'text-amber-400' : 'text-[#0b57d0]'} font-semibold hover:underline`}
        >
          {isDeviceMode ? <Monitor className="w-3.5 h-3.5" /> : <Smartphone className="w-3.5 h-3.5" />}
          <span>{isDeviceMode ? 'Full Width' : 'Phone Frame'}</span>
        </button>
      </div>

      {/* Main Container */}
      {isDeviceMode ? (
        /* Authentic Smartphone Mockup */
        <div className={`relative w-full sm:w-[400px] h-[100dvh] sm:h-[844px] ${isDarkScreen ? 'bg-[#0a0d12] border-[#252830] shadow-[0_25px_60px_rgba(0,0,0,0.6)]' : 'bg-white border-[#1f1f1f] shadow-[0_20px_50px_rgba(0,0,0,0.12)]'} rounded-none sm:rounded-[44px] sm:border-[8px] overflow-hidden flex flex-col transition-colors duration-500`}>
          
          {/* Native Phone Status Bar */}
          <div className={`hidden sm:flex items-center justify-between px-7 pt-3 pb-1 ${isDarkScreen ? 'bg-[#0a0d12] text-white' : 'bg-white text-[#1f1f1f]'} select-none text-[12px] font-semibold z-40 transition-colors`}>
            <span>9:41</span>
            
            {/* Dynamic Island Pill */}
            <div className={`w-20 h-4 ${isDarkScreen ? 'bg-[#161a22] border border-white/10' : 'bg-[#1f1f1f]'} rounded-full flex items-center justify-center`}>
              <div className="w-2 h-2 rounded-full bg-blue-500/30 mr-1.5" />
              <div className="w-6 h-1 bg-gray-600 rounded-full" />
            </div>

            <div className="flex items-center space-x-1.5">
              <span className="text-[10px] font-bold">5G</span>
              <div className={`w-5 h-2.5 rounded-xs border ${isDarkScreen ? 'border-white' : 'border-[#1f1f1f]'} p-0.5 flex items-center`}>
                <div className={`w-3.5 h-1.5 ${isDarkScreen ? 'bg-white' : 'bg-[#1f1f1f]'} rounded-2xs`} />
              </div>
            </div>
          </div>

          {/* Screen Content */}
          <div className={`relative flex-1 flex flex-col overflow-hidden ${isDarkScreen ? 'bg-[#0a0d12]' : 'bg-white'}`}>
            {children}
          </div>

          {/* Bottom Home Indicator */}
          <div className={`hidden sm:flex justify-center pb-2 pt-1 ${isDarkScreen ? 'bg-[#0a0d12]' : 'bg-white'} z-40 transition-colors`}>
            <div className={`w-32 h-1 ${isDarkScreen ? 'bg-white/30' : 'bg-[#1f1f1f]/30'} rounded-full`} />
          </div>

        </div>
      ) : (
        /* Full Width Container */
        <div className={`w-full max-w-xl h-[94vh] ${isDarkScreen ? 'bg-[#0a0d12] text-white border-white/10' : 'bg-white text-[#1f1f1f] border-[#e0e2ec]'} rounded-3xl shadow-xl border overflow-hidden flex flex-col relative transition-colors`}>
          {children}
        </div>
      )}

    </div>
  );
};
