import React, { useRef, useEffect, useState } from 'react';
import { X, Trophy, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

export const ScratchCardModal = ({ onClose, onRewardClaimed }) => {
  const canvasRef = useRef(null);
  const [isScratched, setIsScratched] = useState(false);
  const [rewardAmount] = useState(25);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Draw the Google Pay scratch overlay with gradient
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, '#1a73e8');
    gradient.addColorStop(0.5, '#4285f4');
    gradient.addColorStop(1, '#174ea6');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw festive patterns and text
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = 'bold 16px "Google Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Scratch here to win!', canvas.width / 2, canvas.height / 2 - 10);
    
    ctx.font = '12px "Google Sans", sans-serif';
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.fillText('Google Pay Rewards', canvas.width / 2, canvas.height / 2 + 15);

    let isDrawing = false;
    let scratchedPixels = 0;

    const scratch = (x, y) => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(x, y, 22, 0, Math.PI * 2);
      ctx.fill();

      scratchedPixels += 1;
      if (scratchedPixels > 25 && !isScratched) {
        revealFullReward();
      }
    };

    const handleMouseMove = (e) => {
      if (!isDrawing) return;
      const rect = canvas.getBoundingClientRect();
      scratch(e.clientX - rect.left, e.clientY - rect.top);
    };

    const handleTouchMove = (e) => {
      if (e.touches.length === 0) return;
      const rect = canvas.getBoundingClientRect();
      scratch(e.touches[0].clientX - rect.left, e.touches[0].clientY - rect.top);
    };

    canvas.addEventListener('mousedown', () => (isDrawing = true));
    window.addEventListener('mouseup', () => (isDrawing = false));
    canvas.addEventListener('mousemove', handleMouseMove);

    canvas.addEventListener('touchstart', () => (isDrawing = true));
    window.addEventListener('touchend', () => (isDrawing = false));
    canvas.addEventListener('touchmove', handleTouchMove);

    return () => {
      window.removeEventListener('mouseup', () => {});
      window.removeEventListener('touchend', () => {});
    };
  }, []);

  const revealFullReward = () => {
    setIsScratched(true);
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#FBBC04', '#EA4335', '#4285F4', '#34A853']
      });
    } catch (e) {}

    onRewardClaimed?.(rewardAmount);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-xs bg-white rounded-3xl shadow-2xl overflow-hidden p-6 text-center">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold mb-3">
          <Trophy className="w-3.5 h-3.5" />
          <span>LUCKY SCRATCH CARD</span>
        </div>

        <h3 className="font-semibold text-gray-900 text-lg">
          Google Pay Reward
        </h3>
        <p className="text-xs text-gray-500 mb-4">
          Scratch below to claim your cashback!
        </p>

        {/* Scratch Area */}
        <div className="relative w-60 h-60 mx-auto rounded-2xl overflow-hidden shadow-inner border border-gray-200 flex items-center justify-center bg-gradient-to-br from-amber-100 via-amber-50 to-orange-100">
          
          {/* Uncovered Reward underneath */}
          <div className="flex flex-col items-center justify-center p-4">
            <span className="text-4xl mb-1">🎉</span>
            <span className="text-xs text-gray-600 font-medium">You won cashback</span>
            <div className="text-4xl font-extrabold font-sans text-[#137333] my-1">
              ₹{rewardAmount}
            </div>
            <p className="text-[11px] text-gray-500">Credited to HDFC Bank •••• 4092</p>
          </div>

          {/* Canvas Scratch Layer */}
          <canvas
            ref={canvasRef}
            width={240}
            height={240}
            className={`scratch-canvas absolute inset-0 cursor-pointer transition-opacity duration-500 ${
              isScratched ? 'opacity-0 pointer-events-none' : 'opacity-100'
            }`}
          />
        </div>

        {/* Quick reveal button */}
        {!isScratched ? (
          <button
            onClick={revealFullReward}
            className="mt-4 text-xs text-[#1a73e8] font-semibold hover:underline"
          >
            Or tap here to reveal instantly
          </button>
        ) : (
          <button
            onClick={onClose}
            className="mt-4 w-full py-2.5 bg-[#1a73e8] hover:bg-[#174ea6] text-white rounded-full text-xs font-medium transition-all"
          >
            Claim & Close
          </button>
        )}

      </div>
    </div>
  );
};
