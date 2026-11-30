import React, { useState, useMemo } from 'react';
import { 
  ChevronLeft, Search, MoreVertical, X, Check, AlertCircle, 
  Sparkles, ChevronRight
} from 'lucide-react';
import { PGRentOrbitTracker } from './PGRentOrbitTracker';
import { pgInfo } from '../data/mockData';

// Google Gemini / Gen AI authentic 4-pointed gradient sparkle
const GeminiSparkleIcon = ({ className = "w-4 h-4" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none">
    <path
      d="M12 2C12 7.52 7.52 12 2 12C7.52 12 12 16.48 12 22C12 16.48 16.48 12 22 12C16.48 12 12 7.52 12 2Z"
      fill="url(#gemini_sparkle_grad)"
    />
    <defs>
      <linearGradient id="gemini_sparkle_grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
        <stop stopColor="#4285F4" />
        <stop offset="0.35" stopColor="#9B72CB" />
        <stop offset="0.7" stopColor="#D96570" />
        <stop offset="1" stopColor="#FBBC05" />
      </linearGradient>
    </defs>
  </svg>
);

export const TransactionHistoryScreen = ({ 
  transactions, 
  viewMode: controlledViewMode,
  onViewModeChange,
  onBack, 
  onSelectTransaction,
  onPaymentComplete
}) => {
  // View mode: 'ledger' (standard transaction list) vs 'orbit' (curated Gen AI view)
  const [internalViewMode, setInternalViewMode] = useState('ledger');
  const viewMode = controlledViewMode !== undefined ? controlledViewMode : internalViewMode;
  const setViewMode = onViewModeChange || setInternalViewMode;

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all'); // 'all' | 'pg_rent' | 'debit' | 'credit'

  // Filter logic for ledger view
  const filtered = useMemo(() => {
    return transactions.filter(txn => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = txn.recipientName.toLowerCase().includes(q);
        const matchesHandle = txn.recipientHandle ? txn.recipientHandle.toLowerCase().includes(q) : false;
        const matchesNote = txn.note ? txn.note.toLowerCase().includes(q) : false;
        const matchesAmount = String(txn.amount).includes(q);
        if (!matchesName && !matchesHandle && !matchesNote && !matchesAmount) return false;
      }

      // Filter
      if (selectedFilter === 'pg_rent' && !txn.isPgRent) return false;
      if (selectedFilter === 'debit' && txn.type !== 'debit') return false;
      if (selectedFilter === 'credit' && txn.type !== 'credit') return false;

      return true;
    });
  }, [transactions, searchQuery, selectedFilter]);

  // Group by month with ordered history (November 2026, October 2026, September 2026)
  const monthGroups = useMemo(() => {
    const order = ['November 2026', 'October 2026', 'September 2026'];
    const groups = {};

    filtered.forEach(item => {
      const groupKey = item.monthGroup || 'November 2026';
      if (!groups[groupKey]) {
        groups[groupKey] = [];
      }
      groups[groupKey].push(item);
    });

    const sortedKeys = Object.keys(groups).sort((a, b) => {
      const idxA = order.indexOf(a);
      const idxB = order.indexOf(b);
      if (idxA !== -1 && idxB !== -1) return idxA - idxB;
      if (idxA !== -1) return -1;
      if (idxB !== -1) return 1;
      return b.localeCompare(a);
    });

    return sortedKeys.map(key => {
      const items = groups[key];
      const parts = key.split(' ');
      const monthName = parts[0] || key;
      const year = parts[1] || '2026';
      const creditTotal = items
        .filter(t => t.type === 'credit')
        .reduce((sum, t) => sum + t.amount, 0);

      return {
        key,
        monthName,
        year,
        creditTotal,
        items
      };
    });
  }, [filtered]);

  // 1. If in 'orbit' mode, render the celestial Generative UI PG Rent Orbit Tracker
  if (viewMode === 'orbit') {
    return (
      <PGRentOrbitTracker
        onBack={() => setViewMode('ledger')}
        onToggleHistoryView={() => setViewMode('ledger')}
        onOpenTransactionDetail={onSelectTransaction}
        onPaymentComplete={onPaymentComplete}
      />
    );
  }

  // 2. LEDGER VIEW: 100% Exact match to User's Reference Screenshot (media_1793740339751_5476705d.png)
  return (
    <div className="flex-1 overflow-y-auto bg-white text-[#1f1f1f] select-none no-scrollbar flex flex-col h-full font-['Google_Sans',sans-serif]">
      
      {/* 1. TOP APP BAR: SEARCH BAR PILL HEADER MATCHING REFERENCE IMAGE 1 */}
      <div className="sticky top-0 z-30 bg-white px-4 pt-3 pb-2 shadow-2xs">
        
        {/* Single Rounded Search Bar Pill with Back Chevron and 3-dots */}
        <div className="h-12 rounded-full border border-[#747775]/50 bg-white px-3 flex items-center justify-between">
          <button
            onClick={onBack}
            className="p-1 -ml-0.5 rounded-full hover:bg-[#f0f4f9] text-[#1f1f1f] transition-colors focus:outline-none"
            title="Back"
          >
            <ChevronLeft className="w-6 h-6 stroke-[2.2]" />
          </button>
          
          <input
            type="text"
            placeholder="Search transactions"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 bg-transparent px-3 text-[16px] text-[#1f1f1f] placeholder-[#444746] font-['Google_Sans',sans-serif] font-normal focus:outline-none"
          />

          {searchQuery && (
            <button onClick={() => setSearchQuery('')} className="p-1 text-gray-500 mr-1">
              <X className="w-4 h-4" />
            </button>
          )}

          <button
            onClick={() => alert("Options: Export statements, Filter by date, Help & feedback")}
            className="p-1 text-[#1f1f1f] hover:bg-[#f0f4f9] rounded-full"
            title="More options"
          >
            <MoreVertical className="w-5 h-5 text-[#1f1f1f]" />
          </button>
        </div>

        {/* 2. FILTER CHIPS ROW MATCHING REFERENCE IMAGE 1 */}
        <div className="flex items-center space-x-2 pt-2.5 overflow-x-auto no-scrollbar">
          {/* Status ▾ */}
          <button 
            onClick={() => setSelectedFilter(selectedFilter === 'all' ? 'credit' : 'all')}
            className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg border text-[13px] font-['Google_Sans',sans-serif] font-medium whitespace-nowrap transition-colors ${
              selectedFilter === 'credit' 
                ? 'bg-[#d3e3fd] text-[#041e49] border-transparent font-semibold' 
                : 'bg-white text-[#1f1f1f] border-[#747775]/60 hover:bg-[#f0f4f9]'
            }`}
          >
            <span>Status</span>
            <span className="text-[10px] text-[#444746]">▾</span>
          </button>

          {/* Payment method ▾ */}
          <button 
            onClick={() => alert("Filter by Bank Account or UPI")}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg border border-[#747775]/60 bg-white text-[13px] font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f] whitespace-nowrap hover:bg-[#f0f4f9]"
          >
            <span>Payment method</span>
            <span className="text-[10px] text-[#444746]">▾</span>
          </button>

          {/* Date ▾ */}
          <button 
            onClick={() => alert("Filter by Date Range")}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg border border-[#747775]/60 bg-white text-[13px] font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f] whitespace-nowrap hover:bg-[#f0f4f9]"
          >
            <span>Date</span>
            <span className="text-[10px] text-[#444746]">▾</span>
          </button>

          {/* PG Student Rent Filter */}
          <button
            onClick={() => setSelectedFilter(selectedFilter === 'pg_rent' ? 'all' : 'pg_rent')}
            className={`flex items-center space-x-1 px-3.5 py-1.5 rounded-lg border text-[13px] font-['Google_Sans',sans-serif] font-medium whitespace-nowrap transition-colors ${
              selectedFilter === 'pg_rent'
                ? 'bg-[#c4eed0] text-[#137333] border-[#34A853] font-semibold'
                : 'bg-white text-[#1f1f1f] border-[#747775]/60 hover:bg-[#f0f4f9]'
            }`}
          >
            <span>🏠 PG Rent</span>
          </button>

          {/* Gen AI Initiator Chip in Google Pay Font */}
          <button
            onClick={() => setViewMode('orbit')}
            className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg border border-[#c2e7ff] bg-gradient-to-r from-[#edf2fa] to-[#e8f0fe] hover:bg-[#d3e3fd] text-[13px] font-['Google_Sans',sans-serif] font-semibold text-[#0b57d0] whitespace-nowrap shadow-2xs shrink-0"
            title="Initiate Gen AI PG Rent Tracker"
          >
            <GeminiSparkleIcon className="w-3.5 h-3.5" />
            <span>Gen AI</span>
          </button>
        </div>

      </div>

      {/* 2. OPTION FOR PG OWNER TO INITIATE GEN AI */}
      <div className="px-4 pt-2 pb-1 bg-white">
        <div 
          onClick={() => setViewMode('orbit')}
          className="p-3.5 rounded-2xl bg-[#f8fafd] border border-[#d3e3fd] hover:bg-[#edf2fa] text-[#1f1f1f] flex items-center justify-between shadow-2xs cursor-pointer active:scale-[0.99] transition-all group"
        >
          <div className="flex items-center space-x-3 overflow-hidden">
            <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-[#c2e7ff] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
              <GeminiSparkleIcon className="w-5 h-5" />
            </div>
            <div className="overflow-hidden">
              <div className="flex items-center space-x-2">
                <span className="font-['Google_Sans',sans-serif] font-bold text-[15px] text-[#1f1f1f] tracking-tight">
                  Gen AI
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-[#c2e7ff] text-[#001d35] font-['Google_Sans',sans-serif]">
                  PG Rent Tally
                </span>
              </div>
              <p className="text-xs text-[#444746] font-['Google_Sans',sans-serif] truncate mt-0.5">
                ₹{pgInfo.totalReceivedRent.toLocaleString('en-IN')} / ₹{pgInfo.totalExpectedRent.toLocaleString('en-IN')} received • Orbit & Tray
              </p>
            </div>
          </div>

          {/* Initiate Button in Google Pay Font */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setViewMode('orbit');
            }}
            className="px-3.5 py-1.5 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] text-white text-xs font-['Google_Sans',sans-serif] font-medium shadow-xs shrink-0 flex items-center space-x-1 active:scale-95 transition-transform"
          >
            <span>Initiate</span>
            <ChevronRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </button>
        </div>
      </div>

      {/* 3. TRANSACTION LEDGER CONTENT: 2-3 MONTHS MERGED HISTORY */}
      <div className="flex-1 overflow-y-auto no-scrollbar pb-6">
        
        {monthGroups.map((group) => (
          <div key={group.key} className="mb-4">
            {/* Month Heading Row matching Google Pay: Year on top, Month large bold on left, '+ ₹...' on right */}
            <div className="sticky top-0 z-20 px-4 pt-3 pb-2 flex items-end justify-between bg-white/95 backdrop-blur-sm border-b border-[#f0f4f9]">
              <div>
                <span className="text-[12px] font-['Google_Sans',sans-serif] font-bold text-[#444746] block leading-none mb-1">
                  {group.year}
                </span>
                <h2 className="text-[22px] font-['Google_Sans',sans-serif] font-bold text-[#1f1f1f] tracking-tight leading-none">
                  {group.monthName}
                </h2>
              </div>
              {group.creditTotal > 0 && (
                <div className="text-right">
                  <span className="text-[17px] font-['Google_Sans',sans-serif] font-bold text-[#137333] tracking-tight">
                    + ₹{group.creditTotal.toLocaleString('en-IN')}
                  </span>
                </div>
              )}
            </div>

            {/* TRANSACTIONS LIST FOR THIS MONTH */}
            <div className="divide-y divide-[#f5f5f5]">
              {group.items.map((txn) => {
                const isCredit = txn.type === 'credit';
                const isRent = txn.isPgRent;

                return (
                  <button
                    key={txn.id}
                    onClick={() => onSelectTransaction(txn)}
                    className={`w-full px-4 py-3.5 flex items-center justify-between hover:bg-[#f0f4f9] active:bg-[#e9eef6] transition-colors text-left group focus:outline-none ${
                      isRent ? 'bg-[#c4eed0]/15' : ''
                    }`}
                  >
                    {/* Left: Avatar + Details */}
                    <div className="flex items-center space-x-3.5 overflow-hidden pr-3">
                      
                      {/* Circular Avatar with Solid Color and Initial */}
                      <div 
                        className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 overflow-hidden shadow-2xs"
                        style={{ backgroundColor: txn.avatarBgHex || '#004ea8' }}
                      >
                        {txn.avatar && isRent ? (
                          <img
                            src={txn.avatar}
                            alt={txn.recipientName}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span className="text-[16px] font-['Google_Sans',sans-serif] font-bold text-white">
                            {txn.initials ? txn.initials.charAt(0) : txn.recipientName.charAt(0)}
                          </span>
                        )}
                      </div>

                      {/* Recipient Name, Note, and Date */}
                      <div className="overflow-hidden">
                        <div className="flex items-center space-x-1.5">
                          <h3 className="font-['Google_Sans',sans-serif] font-bold text-[14.5px] text-[#1f1f1f] tracking-normal leading-snug truncate">
                            {txn.recipientName}
                          </h3>
                          {isRent && (
                            <span className="px-1.5 py-0.2 rounded text-[10px] font-bold bg-[#c4eed0] text-[#0f5223] shrink-0">
                              Rent
                            </span>
                          )}
                        </div>
                        <p className="font-['Google_Sans',sans-serif] font-normal text-[12.5px] text-[#444746] mt-0.5 leading-tight truncate">
                          {txn.date || txn.time} {txn.note ? `• ${txn.note}` : ''}
                        </p>
                      </div>
                    </div>

                    {/* Right: Amount */}
                    <div className="text-right shrink-0">
                      <span className={`font-['Google_Sans',sans-serif] font-bold text-[15.5px] tracking-tight ${
                        isCredit ? 'text-[#137333]' : 'text-[#1f1f1f]'
                      }`}>
                        {isCredit ? `+ ₹${txn.amount.toLocaleString('en-IN')}` : `₹${txn.amount.toLocaleString('en-IN')}`}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}

        {monthGroups.length === 0 && (
          <div className="py-16 text-center text-[#444746]">
            <p className="text-sm font-medium">No transactions found</p>
          </div>
        )}

        {/* 4. BOTTOM PROMO CARD MATCHING REFERENCE IMAGE 1 */}
        <div className="px-4 pt-4 pb-12">
          <div className="p-4 rounded-2xl bg-[#f8fafd] border border-[#e0e2ec] flex items-center justify-between">
            <div>
              <h4 className="font-['Google_Sans',sans-serif] font-bold text-[14px] text-[#1f1f1f]">
                No more QR approvals
              </h4>
              <p className="font-['Google_Sans',sans-serif] font-normal text-[12px] text-[#444746] mt-0.5">
                Set up Pocket Money
              </p>
            </div>
            
            {/* Handshake / Pocket Money Avatar Graphic */}
            <div className="w-14 h-14 rounded-full bg-[#feefe3] flex items-center justify-center text-2xl shadow-2xs">
              🤝
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};