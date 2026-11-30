import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Delete } from 'lucide-react';
import { currentUser } from '../data/mockData';

export const CheckBalanceModal = ({ onClose }) => {
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [showBalance, setShowBalance] = useState(false);

  const handleKeyPress = (val) => {
    if (loading || showBalance) return;
    
    if (val === 'backspace') {
      setPin(prev => prev.slice(0, -1));
    } else {
      if (pin.length < 4) {
        const next = pin + val;
        setPin(next);
        if (next.length === 4) {
          setLoading(true);
          setTimeout(() => {
            setLoading(false);
            setShowBalance(true);
          }, 1000);
        }
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col p-5">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="w-5 h-5 text-[#1a73e8]" />
            <span className="text-sm font-semibold text-gray-800">Check Account Balance</span>
          </div>
          <button onClick={onClose} className="p-1 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100">
            <X className="w-5 h-5" />
          </button>
        </div>

        {!showBalance ? (
          <div className="py-4">
            <div className="text-center">
              <div className="inline-block p-2.5 rounded-full bg-blue-50 text-[#1a73e8] font-bold text-sm mb-2">
                HDFC Bank
              </div>
              <p className="text-xs text-gray-500 font-mono">Savings A/C •••• 4092</p>
              <h3 className="text-base font-semibold text-gray-800 mt-3">
                Enter 4-Digit UPI PIN
              </h3>

              {/* Masked PIN dots */}
              <div className="flex justify-center space-x-4 my-6">
                {[0, 1, 2, 3].map((index) => (
                  <div
                    key={index}
                    className={`w-3.5 h-3.5 rounded-full border-2 transition-all duration-200 ${
                      pin.length > index
                        ? 'bg-[#1a73e8] border-[#1a73e8] scale-110 shadow-sm'
                        : 'border-gray-400 bg-white'
                    }`}
                  />
                ))}
              </div>

              {loading && (
                <div className="text-xs text-[#1a73e8] font-medium animate-pulse mb-3">
                  Fetching balance from bank...
                </div>
              )}
            </div>

            {/* Numeric Keypad */}
            <div className="grid grid-cols-3 gap-2 pt-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <button
                  key={num}
                  disabled={loading}
                  onClick={() => handleKeyPress(String(num))}
                  className="h-11 rounded-xl bg-gray-50 hover:bg-gray-100 font-sans font-semibold text-gray-800 text-lg shadow-sm border border-gray-200 active:scale-95 transition-all flex items-center justify-center"
                >
                  {num}
                </button>
              ))}
              <div />
              <button
                disabled={loading}
                onClick={() => handleKeyPress('0')}
                className="h-11 rounded-xl bg-gray-50 hover:bg-gray-100 font-sans font-semibold text-gray-800 text-lg shadow-sm border border-gray-200 active:scale-95 transition-all flex items-center justify-center"
              >
                0
              </button>
              <button
                disabled={loading}
                onClick={() => handleKeyPress('backspace')}
                className="h-11 rounded-xl bg-gray-50 hover:bg-gray-100 text-gray-600 shadow-sm border border-gray-200 active:scale-95 transition-all flex items-center justify-center"
              >
                <Delete className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        ) : (
          /* Balance Revealed */
          <div className="py-6 text-center animate-in zoom-in-95 duration-200">
            <div className="w-16 h-16 rounded-full bg-[#e6f4ea] text-[#137333] flex items-center justify-center mx-auto mb-3 shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <p className="text-xs text-gray-500 font-medium">Available Bank Balance</p>
            <h2 className="text-3xl font-bold text-gray-900 font-sans mt-1">
              ₹{currentUser.totalBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </h2>

            <div className="mt-4 p-3 bg-gray-50 rounded-2xl border border-gray-200/80 text-left text-xs space-y-1 text-gray-600">
              <div className="flex justify-between">
                <span>Account:</span>
                <span className="font-semibold text-gray-800">HDFC Bank •••• 4092</span>
              </div>
              <div className="flex justify-between">
                <span>As of:</span>
                <span>Today, {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              </div>
              <div className="flex justify-between">
                <span>UPI ID:</span>
                <span className="font-mono">{currentUser.upiId}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="mt-6 w-full py-3 bg-[#1a73e8] hover:bg-[#174ea6] text-white font-medium rounded-full text-sm shadow transition-all active:scale-[0.99]"
            >
              Close
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
