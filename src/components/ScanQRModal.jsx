import React, { useState, useEffect } from 'react';
import { X, Flashlight, Image, QrCode, ArrowRight, CheckCircle2 } from 'lucide-react';

export const ScanQRModal = ({ onClose, onScanSuccess }) => {
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(null);

  // Preset quick QRs to simulate scanning in the browser
  const mockQRCodes = [
    {
      name: "Starbucks Indiranagar",
      upiId: "starbucks.india@okhdfcbank",
      amount: 340,
      note: "Coffee & Pastry",
      category: "Food & Drinks"
    },
    {
      name: "Local Grocery Mart",
      upiId: "grocerymart@icici",
      amount: 480,
      note: "Daily essentials",
      category: "Shopping"
    },
    {
      name: "Rahul Sharma",
      upiId: "rahul99@okaxis",
      amount: 250,
      note: "Evening snacks",
      category: "Transfers"
    }
  ];

  const handleSimulateScan = (qr) => {
    setSelectedPreset(qr);
    setTimeout(() => {
      onScanSuccess({
        recipientName: qr.name,
        recipientHandle: qr.upiId,
        amount: qr.amount,
        note: qr.note,
        category: qr.category
      });
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md">
      <div className="relative w-full max-w-md h-[95vh] sm:h-[680px] bg-neutral-900 rounded-3xl overflow-hidden flex flex-col text-white shadow-2xl">
        
        {/* Top Controls Bar */}
        <div className="relative z-10 flex items-center justify-between p-4 bg-gradient-to-b from-black/80 to-transparent">
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <span className="text-sm font-medium tracking-wide">Scan any QR code</span>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setFlashlightOn(!flashlightOn)}
              className={`p-2 rounded-full backdrop-blur-sm transition-colors ${
                flashlightOn ? 'bg-amber-400 text-black' : 'bg-white/10 hover:bg-white/20 text-white'
              }`}
              title="Toggle Torch"
            >
              <Flashlight className="w-5 h-5" />
            </button>
            <button
              onClick={() => alert("Upload QR code from gallery")}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm transition-colors"
              title="Upload QR from Gallery"
            >
              <Image className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Viewfinder Camera Simulation */}
        <div className="relative flex-1 flex flex-col items-center justify-center p-6">
          
          {/* Animated Viewfinder Box */}
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl border-2 border-white/20 overflow-hidden flex items-center justify-center">
            
            {/* Viewfinder Corners (Google Blue style) */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-[#4285f4] rounded-tl-xl" />
            <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-[#ea4335] rounded-tr-xl" />
            <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-[#34a853] rounded-bl-xl" />
            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-[#fbbc04] rounded-br-xl" />

            {/* Scanning Laser Line */}
            <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-[#4285f4] via-[#34a853] to-[#ea4335] shadow-[0_0_12px_#4285f4] animate-scan" />

            {/* Inner QR watermark indicator */}
            <QrCode className="w-24 h-24 text-white/15 animate-pulse" />

            {/* Flashlight beam simulation */}
            {flashlightOn && (
              <div className="absolute inset-0 bg-yellow-100/10 pointer-events-none mix-blend-overlay" />
            )}

            {selectedPreset && (
              <div className="absolute inset-0 bg-emerald-600/90 flex flex-col items-center justify-center p-4 text-center animate-in fade-in">
                <CheckCircle2 className="w-12 h-12 text-white mb-2 animate-bounce" />
                <p className="font-bold text-white text-base">QR Recognized!</p>
                <p className="text-xs text-emerald-100">{selectedPreset.name}</p>
              </div>
            )}
          </div>

          <p className="mt-4 text-xs text-white/70 text-center font-medium">
            Align QR code within the frame to scan automatically
          </p>
        </div>

        {/* Quick Simulator Bar for testing */}
        <div className="p-4 bg-neutral-800/90 backdrop-blur-md border-t border-neutral-700/60 rounded-b-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
            Simulate scanning a real merchant QR:
          </p>
          <div className="space-y-1.5">
            {mockQRCodes.map((qr, idx) => (
              <button
                key={idx}
                onClick={() => handleSimulateScan(qr)}
                className="w-full flex items-center justify-between px-3 py-2 bg-neutral-700/60 hover:bg-neutral-600/80 rounded-xl text-left transition-all active:scale-[0.98]"
              >
                <div className="flex items-center space-x-2.5">
                  <div className="w-7 h-7 rounded-lg bg-blue-500/20 text-[#4285f4] flex items-center justify-center font-bold text-xs">
                    QR
                  </div>
                  <div>
                    <span className="text-xs font-medium text-white block">{qr.name}</span>
                    <span className="text-[10px] text-neutral-400 font-mono">{qr.upiId}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-1.5 text-xs text-emerald-400 font-medium">
                  <span>₹{qr.amount}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @keyframes scan {
          0% { top: 4%; opacity: 0.9; }
          50% { top: 94%; opacity: 1; }
          100% { top: 4%; opacity: 0.9; }
        }
        .animate-scan {
          animation: scan 2.4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};
