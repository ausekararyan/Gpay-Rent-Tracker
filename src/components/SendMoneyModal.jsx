import React, { useState } from 'react';
import { X, Check, ShieldCheck, ChevronDown, Delete, ArrowRight, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { currentUser } from '../data/mockData';
import { GooglePayLogo } from './GooglePayLogo';

export const SendMoneyModal = ({ recipient, onClose, onPaymentComplete }) => {
  const [amount, setAmount] = useState(recipient?.amount ? String(recipient.amount) : '');
  const [note, setNote] = useState(recipient?.note || '');
  const [selectedBank, setSelectedBank] = useState(currentUser.bankAccounts[0]);
  const [step, setStep] = useState('amount'); // 'amount' | 'pin' | 'success'
  const [pin, setPin] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [txnDetails, setTxnDetails] = useState(null);

  const quickAmounts = [100, 250, 500, 1000, 2000];

  const handleKeypadPress = (val) => {
    if (step === 'amount') {
      if (val === 'backspace') {
        setAmount(prev => prev.slice(0, -1));
      } else if (val === '.') {
        if (!amount.includes('.')) setAmount(prev => prev + '.');
      } else {
        if (amount.length < 7) {
          setAmount(prev => prev + val);
        }
      }
    } else if (step === 'pin') {
      if (val === 'backspace') {
        setPin(prev => prev.slice(0, -1));
      } else if (val !== '.') {
        if (pin.length < 4) {
          const nextPin = pin + val;
          setPin(nextPin);
          if (nextPin.length === 4) {
            triggerPaymentExecution(nextPin);
          }
        }
      }
    }
  };

  const triggerPaymentExecution = (enteredPin) => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep('success');

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#4285F4', '#EA4335', '#FBBC05', '#34A853', '#1a73e8']
        });
      } catch (e) {
        // graceful fallback
      }

      const newTxn = {
        id: `txn-${Date.now()}`,
        recipientName: recipient.name || recipient.recipientName || 'Recipient',
        recipientHandle: recipient.upiId || recipient.recipientHandle || 'recipient@okhdfcbank',
        category: recipient.category || 'Transfers',
        amount: parseFloat(amount) || 100,
        type: 'debit',
        status: 'completed',
        date: 'Nov 3, 2026',
        time: 'Just now',
        timestamp: new Date().toISOString(),
        monthGroup: 'November 2026',
        upiRefId: `430${Math.floor(100000000 + Math.random() * 900000000)}`,
        googleTxnId: `CICAgK${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
        paymentMethod: `${selectedBank.bankName} ${selectedBank.accountNumberMasked}`,
        note: note || 'Transfer via Google Pay',
        avatarBg: 'bg-google-blue',
        initials: (recipient.name || recipient.recipientName || 'RE').slice(0, 2).toUpperCase(),
        avatar: recipient.avatar,
        isMerchant: !!recipient.isMerchant
      };

      setTxnDetails(newTxn);
      onPaymentComplete?.(newTxn);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-2 sm:p-4 animate-in fade-in duration-200">
      
      {/* Container */}
      <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col min-h-[580px]">
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-100">
          <div className="flex items-center space-x-2">
            <GooglePayLogo className="h-5" />
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1: AMOUNT ENTRY */}
        {step === 'amount' && (
          <div className="flex-1 flex flex-col justify-between p-5">
            
            {/* Recipient Profile */}
            <div className="flex flex-col items-center text-center">
              {recipient?.avatar ? (
                <img
                  src={recipient.avatar}
                  alt={recipient.name || recipient.recipientName}
                  className="w-16 h-16 rounded-full object-cover border-2 border-white shadow-md mb-2"
                />
              ) : (
                <div className={`w-16 h-16 rounded-full ${recipient?.color || recipient?.avatarBg || 'bg-blue-600'} text-white flex items-center justify-center font-bold text-xl shadow-md mb-2`}>
                  {recipient?.initials || (recipient?.name || recipient?.recipientName || 'U').slice(0, 2).toUpperCase()}
                </div>
              )}
              <h3 className="font-semibold text-gray-900 text-lg">
                Paying {recipient?.name || recipient?.recipientName}
              </h3>
              <p className="text-xs text-gray-500 font-mono">
                {recipient?.upiId || recipient?.recipientHandle}
              </p>
            </div>

            {/* Huge Amount Input Display */}
            <div className="my-4 text-center">
              <div className="flex items-baseline justify-center">
                <span className="text-3xl font-sans font-medium text-gray-500 mr-1">₹</span>
                <span className="text-5xl font-sans font-bold text-gray-900 tracking-tight">
                  {amount || '0'}
                </span>
              </div>

              {/* Note input */}
              <div className="mt-3 inline-block">
                <input
                  type="text"
                  placeholder="What's this for? (Add a note)"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className="text-xs text-center border-b border-gray-200 focus:border-[#1a73e8] outline-none py-1 px-3 text-gray-700 bg-transparent placeholder-gray-400"
                />
              </div>

              {/* Quick Amount Pills */}
              <div className="flex justify-center gap-1.5 mt-3">
                {quickAmounts.map((q) => (
                  <button
                    key={q}
                    onClick={() => setAmount(String(q))}
                    className="px-2.5 py-1 text-xs font-medium rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                  >
                    +₹{q}
                  </button>
                ))}
              </div>
            </div>

            {/* Bank Selector Bar */}
            <div className="bg-[#f8fafd] border border-gray-200 rounded-2xl p-3 flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2.5">
                <div className="w-7 h-7 rounded-full bg-[#1a73e8] text-white flex items-center justify-center text-xs font-bold">
                  H
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold text-gray-900">{selectedBank.bankName}</p>
                  <p className="text-[11px] text-gray-500">{selectedBank.accountNumberMasked}</p>
                </div>
              </div>
              <span className="text-[11px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full font-medium">
                Primary
              </span>
            </div>

            {/* Proceed Button */}
            <button
              onClick={() => {
                if (!amount || parseFloat(amount) <= 0) {
                  alert('Please enter a valid amount');
                  return;
                }
                setStep('pin');
              }}
              disabled={!amount || parseFloat(amount) <= 0}
              className={`w-full py-3.5 px-4 rounded-full font-medium text-sm flex items-center justify-center space-x-2 transition-all ${
                amount && parseFloat(amount) > 0
                  ? 'bg-[#1a73e8] hover:bg-[#174ea6] text-white shadow-md active:scale-[0.99]'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              <span>Proceed to pay ₹{amount || '0'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STEP 2: UPI PIN ENTRY SIMULATION */}
        {step === 'pin' && (
          <div className="flex-1 flex flex-col justify-between p-5 bg-[#f8fafd]">
            <div className="text-center pt-2">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-blue-100/60 text-[#1a73e8] text-xs font-semibold mb-3">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>UPI SECURE VERIFICATION</span>
              </div>
              
              <h3 className="text-base font-semibold text-gray-800">
                Enter 4-Digit UPI PIN
              </h3>
              <p className="text-xs text-gray-500 mt-1">
                Paying ₹{amount} to {recipient?.name || recipient?.recipientName}
              </p>

              {/* Masked PIN Dots */}
              <div className="flex justify-center space-x-4 my-8">
                {[0, 1, 2, 3].map((index) => (
                  <div
                    key={index}
                    className={`w-4 h-4 rounded-full border-2 transition-all duration-200 ${
                      pin.length > index
                        ? 'bg-[#1a73e8] border-[#1a73e8] scale-110 shadow-sm'
                        : 'border-gray-400 bg-white'
                    }`}
                  />
                ))}
              </div>

              {isProcessing && (
                <div className="flex items-center justify-center space-x-2 text-xs text-gray-600 animate-pulse">
                  <div className="w-2 h-2 rounded-full bg-[#1a73e8] animate-ping" />
                  <span>Connecting to bank servers...</span>
                </div>
              )}
            </div>

            {/* Custom On-screen Keypad */}
            <div className="grid grid-cols-3 gap-2.5 pb-2">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                <button
                  key={num}
                  disabled={isProcessing}
                  onClick={() => handleKeypadPress(String(num))}
                  className="h-12 rounded-xl bg-white hover:bg-gray-50 active:bg-gray-100 font-sans font-semibold text-lg text-gray-800 shadow-sm border border-gray-200 transition-all active:scale-95 flex items-center justify-center"
                >
                  {num}
                </button>
              ))}
              <div />
              <button
                disabled={isProcessing}
                onClick={() => handleKeypadPress('0')}
                className="h-12 rounded-xl bg-white hover:bg-gray-50 active:bg-gray-100 font-sans font-semibold text-lg text-gray-800 shadow-sm border border-gray-200 transition-all active:scale-95 flex items-center justify-center"
              >
                0
              </button>
              <button
                disabled={isProcessing}
                onClick={() => handleKeypadPress('backspace')}
                className="h-12 rounded-xl bg-white hover:bg-gray-50 active:bg-gray-100 font-semibold text-gray-600 shadow-sm border border-gray-200 transition-all active:scale-95 flex items-center justify-center"
              >
                <Delete className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CELEBRATORY SUCCESS SCREEN */}
        {step === 'success' && txnDetails && (
          <div className="flex-1 flex flex-col items-center justify-between p-6 text-center animate-in zoom-in-95 duration-300">
            
            <div className="pt-4 flex flex-col items-center">
              {/* Animated Google Green Checkmark Circle */}
              <div className="w-20 h-20 rounded-full bg-[#e6f4ea] text-[#137333] flex items-center justify-center ring-8 ring-[#e6f4ea]/60 shadow-lg mb-4 animate-bounce-once">
                <Check className="w-12 h-12 stroke-[3]" />
              </div>

              <span className="text-xs font-semibold text-[#137333] uppercase tracking-wider">
                Payment Successful
              </span>
              
              <h2 className="text-4xl font-bold font-sans text-gray-900 mt-2">
                ₹{parseFloat(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </h2>

              <p className="text-sm text-gray-600 mt-1 font-medium">
                Paid to {txnDetails.recipientName}
              </p>

              <div className="mt-6 p-3 bg-gray-50 rounded-2xl border border-gray-200/80 w-full text-left text-xs space-y-1.5 font-mono">
                <div className="flex justify-between text-gray-500">
                  <span>UPI Ref ID:</span>
                  <span className="text-gray-900 font-medium">{txnDetails.upiRefId}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Debited from:</span>
                  <span className="text-gray-900 font-medium">{selectedBank.bankName} {selectedBank.accountNumberMasked}</span>
                </div>
              </div>
            </div>

            <div className="w-full space-y-2 mt-6">
              <button
                onClick={onClose}
                className="w-full py-3.5 bg-[#1a73e8] hover:bg-[#174ea6] text-white font-medium rounded-full text-sm shadow-md transition-all active:scale-[0.99]"
              >
                Done
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
