import React, { useState } from 'react';
import { 
  ArrowLeft, Check, AlertCircle, Clock, Copy, CheckCheck, 
  Share2, Users, HelpCircle 
} from 'lucide-react';
import { GooglePayMark } from './GooglePayLogo';

export const TransactionDetailModal = ({ transaction, onClose, onPayAgain }) => {
  const [copiedKey, setCopiedKey] = useState(null);

  if (!transaction) return null;

  const handleCopy = (text, key) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const isCredit = transaction.type === 'credit';
  const isFailed = transaction.status === 'failed';
  const isCompleted = transaction.status === 'completed' || transaction.status === 'refunded';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      
      {/* Full Sheet styled exactly like Native Google Pay Payment Details */}
      <div className="relative w-full max-w-md h-full sm:h-[92vh] sm:max-h-[820px] bg-white sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden text-[#1f1f1f]">
        
        {/* Top App Bar */}
        <div className="px-3 h-14 flex items-center justify-between border-b border-[#e0e2ec]/50 shrink-0">
          <button
            onClick={onClose}
            className="p-2 -ml-1 rounded-full hover:bg-[#f0f4f9] text-[#1f1f1f] transition-colors focus:outline-none"
          >
            <ArrowLeft className="w-6 h-6 stroke-[2]" />
          </button>
          
          <button
            onClick={() => alert("Help & Support")}
            className="text-sm font-medium text-[#0b57d0] hover:bg-[#f0f4f9] px-3 py-1.5 rounded-full transition-colors"
          >
            Help
          </button>
        </div>

        {/* Scrollable Receipt Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
          
          {/* Recipient Profile & Status Hero */}
          <div className="text-center flex flex-col items-center">
            
            {/* Circular Avatar */}
            {transaction.avatar ? (
              <img
                src={transaction.avatar}
                alt={transaction.recipientName}
                className="w-16 h-16 rounded-full object-cover border border-gray-200 mb-3 shadow-xs"
              />
            ) : (
              <div className={`w-16 h-16 rounded-full ${transaction.avatarBg || 'bg-[#0b57d0]'} text-white font-bold text-2xl flex items-center justify-center mb-3 shadow-xs`}>
                {transaction.initials || transaction.recipientName.slice(0, 2).toUpperCase()}
              </div>
            )}

            {/* Recipient Name & UPI ID */}
            <h2 className="text-xl font-medium text-[#1f1f1f] leading-tight">
              {transaction.recipientName}
            </h2>
            <p className="text-xs text-[#444746] font-mono mt-0.5">
              {transaction.recipientHandle}
            </p>

            {/* Huge Amount */}
            <div className="mt-4 flex items-baseline justify-center">
              <span className={`text-4xl font-sans font-normal tracking-tight ${isCredit ? 'text-[#137333]' : 'text-[#1f1f1f]'}`}>
                {isCredit ? '+ ₹' : '₹'}{transaction.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
              </span>
            </div>

            {/* Status Pill & Timestamp */}
            <div className="mt-3 flex items-center space-x-1.5 text-xs">
              {isCompleted && (
                <div className="flex items-center space-x-1 text-[#137333] font-semibold">
                  <div className="w-4 h-4 rounded-full bg-[#137333] text-white flex items-center justify-center">
                    <Check className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>Completed</span>
                </div>
              )}
              {isFailed && (
                <div className="flex items-center space-x-1 text-[#ba1a1a] font-semibold">
                  <div className="w-4 h-4 rounded-full bg-[#ba1a1a] text-white flex items-center justify-center">
                    <AlertCircle className="w-3 h-3 stroke-[3]" />
                  </div>
                  <span>Failed</span>
                </div>
              )}
              <span className="text-[#444746]">•</span>
              <span className="text-[#444746]">{transaction.date}, {transaction.time}</span>
            </div>

            {/* Note badge */}
            {transaction.note && (
              <div className="mt-3 px-3 py-1 bg-[#f0f4f9] rounded-xl text-xs text-[#444746] font-medium">
                "{transaction.note}"
              </div>
            )}
          </div>

          {/* Details Card (Tonal container) */}
          <div className="bg-[#f0f4f9] rounded-2xl p-4 space-y-3.5 text-xs border border-[#e0e2ec]/40">
            {/* Payment Method */}
            <div className="flex items-center justify-between">
              <span className="text-[#444746]">Payment method</span>
              <span className="font-medium text-[#1f1f1f]">
                {transaction.paymentMethod}
              </span>
            </div>

            {/* UPI Transaction ID */}
            <div className="flex items-center justify-between">
              <span className="text-[#444746]">UPI transaction ID</span>
              <div className="flex items-center space-x-1.5">
                <span className="font-mono text-[#1f1f1f] font-medium">{transaction.upiRefId}</span>
                <button
                  onClick={() => handleCopy(transaction.upiRefId, 'upiRef')}
                  className="p-1 text-[#444746] hover:text-[#1f1f1f]"
                  title="Copy"
                >
                  {copiedKey === 'upiRef' ? (
                    <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Google Transaction ID */}
            <div className="flex items-center justify-between">
              <span className="text-[#444746]">Google transaction ID</span>
              <div className="flex items-center space-x-1.5">
                <span className="font-mono text-[#1f1f1f] font-medium">{transaction.googleTxnId}</span>
                <button
                  onClick={() => handleCopy(transaction.googleTxnId, 'googleTxn')}
                  className="p-1 text-[#444746] hover:text-[#1f1f1f]"
                  title="Copy"
                >
                  {copiedKey === 'googleTxn' ? (
                    <CheckCheck className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Category */}
            <div className="flex items-center justify-between">
              <span className="text-[#444746]">Category</span>
              <span className="font-medium text-[#0b57d0]">
                {transaction.category}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="space-y-2.5 pt-2">
            <button
              onClick={() => {
                onClose();
                onPayAgain?.(transaction);
              }}
              className="w-full h-12 bg-[#0b57d0] hover:bg-[#0842a0] text-white rounded-full font-medium text-sm transition-colors flex items-center justify-center space-x-2 shadow-xs active:scale-[0.99]"
            >
              <span>Pay again</span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleCopy(`Paid ₹${transaction.amount} to ${transaction.recipientName}. Ref: ${transaction.upiRefId}`, 'share')}
                className="h-11 border border-[#747775]/50 hover:bg-[#f0f4f9] text-[#0b57d0] rounded-full text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
              >
                <Share2 className="w-4 h-4" />
                <span>{copiedKey === 'share' ? 'Copied' : 'Share receipt'}</span>
              </button>

              <button
                onClick={() => alert(`Split request sent for ₹${transaction.amount}`)}
                className="h-11 border border-[#747775]/50 hover:bg-[#f0f4f9] text-[#0b57d0] rounded-full text-xs font-semibold flex items-center justify-center space-x-1.5 transition-colors"
              >
                <Users className="w-4 h-4" />
                <span>Split with friends</span>
              </button>
            </div>
          </div>

          {/* Issue Reporting Footer */}
          <div className="pt-4 text-center border-t border-[#e0e2ec]/60">
            <button
              onClick={() => alert("Dispute submitted. Google Pay resolution team will follow up.")}
              className="text-xs text-[#0b57d0] font-semibold hover:underline inline-flex items-center space-x-1"
            >
              <HelpCircle className="w-3.5 h-3.5" />
              <span>Having issues with this payment?</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
