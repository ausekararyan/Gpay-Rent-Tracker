import React, { useState } from 'react';
import { 
  Search, Mic, ChevronRight, Copy, Check, Tv, Zap, Car, 
  Building2, History, Gauge, ChevronDown, ArrowRight
} from 'lucide-react';
import { currentUser, quickContacts, businessesList, pgInfo } from '../data/mockData';
import { 
  ScanQRIcon, PayContactsIcon, PayPhoneIcon, BankTransferIcon, 
  PayUpiIcon, SelfTransferIcon, PayBillsIcon, MobileRechargeIcon,
  RewardsVectorIcon, OffersVectorIcon, ReferralsVectorIcon, IndiHomeVectorIcon
} from './GPayIcons';
import { GooglePayLogo, GooglePayMark } from './GooglePayLogo';

export const HomeScreen = ({ 
  onNavigateToHistory, 
  onOpenScanQR, 
  onOpenSendMoney, 
  onOpenCheckBalance, 
  onOpenScratchCard,
  onOpenBrandGuidelines
}) => {
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleCopyUpi = (e) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(currentUser.upiId);
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  // 4 Top Actions matching Reference Image 2
  const topActions = [
    {
      id: 'scan-qr',
      label: 'Scan any QR code',
      icon: ScanQRIcon,
      onClick: onOpenScanQR,
    },
    {
      id: 'pay-anyone',
      label: 'Pay anyone',
      icon: PayContactsIcon,
      onClick: () => onOpenSendMoney(quickContacts[0]),
    },
    {
      id: 'bank-transfer',
      label: 'Bank transfer',
      icon: BankTransferIcon,
      onClick: () => onOpenSendMoney({ name: 'Bank Recipient', upiId: 'bank@upi' }),
    },
    {
      id: 'mobile-recharge',
      label: 'Mobile recharge',
      icon: MobileRechargeIcon,
      onClick: () => alert('Opening Mobile Recharge'),
    },
  ];

  const peopleGrid = quickContacts.slice(0, 7);

  return (
    <div className="flex-1 overflow-y-auto bg-white text-[#1f1f1f] select-none no-scrollbar font-['Google_Sans',sans-serif]">
      
      {/* 1. TOP HEADER WITH SKY-BLUE GRADIENT & SEARCH PILL MATCHING REFERENCE IMAGE 2 */}
      <div className="bg-gradient-to-b from-[#87c4fe] via-[#cce4ff]/60 to-white px-4 pt-3 pb-2">
        
        {/* Search Bar Pill matching Reference Image 2 */}
        <div className="flex items-center bg-white rounded-full h-12 px-4 shadow-sm border border-[#e0e2ec]/60">
          <Search className="w-5 h-5 text-[#444746] mr-3 shrink-0 stroke-[2.2]" />
          <input
            type="text"
            placeholder="Pay friends and merchants"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-transparent text-[16px] text-[#1f1f1f] placeholder-[#444746] font-['Google_Sans',sans-serif] font-normal focus:outline-none"
          />
          {searchQuery ? (
            <button onClick={() => setSearchQuery('')} className="p-1 text-gray-500 mr-1">
              ✕
            </button>
          ) : null}
          
          {/* Profile Avatar on Right */}
          <button 
            onClick={() => onOpenCheckBalance()}
            className="relative shrink-0 focus:outline-none rounded-full ml-2"
            title="Profile"
          >
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80"
              alt="Profile"
              className="w-8 h-8 rounded-full object-cover ring-1 ring-black/10"
            />
          </button>
        </div>

        {/* 2. HERO PROMO BANNER: DIWALI LOANS CASHBACK MATCHING REFERENCE IMAGE 2 */}
        <div className="mt-3.5 p-4 rounded-3xl bg-gradient-to-r from-[#d2e7ff] via-[#e5f0ff] to-[#fce4ec] border border-[#c2e7ff] relative overflow-hidden shadow-2xs">
          <div className="relative z-10 max-w-[210px]">
            <h2 className="text-[17px] font-['Google_Sans',sans-serif] font-bold text-[#1f1f1f] leading-tight">
              ₹1,000 cashback on loans
            </h2>
            <p className="text-[12px] font-['Google_Sans',sans-serif] text-[#444746] mt-1 leading-snug">
              Low EMI loans for your Diwali plans
            </p>
            <button 
              onClick={() => alert("Diwali Loan Offers")}
              className="mt-3 inline-flex items-center space-x-1.5 text-xs font-['Google_Sans',sans-serif] font-bold text-[#0b57d0] hover:underline"
            >
              <span>Apply now</span>
              <div className="w-5 h-5 rounded-full bg-[#0b57d0] text-white flex items-center justify-center">
                <ArrowRight className="w-3 h-3 stroke-[3]" />
              </div>
            </button>
          </div>

          {/* Diya & Phone Illustration */}
          <div className="absolute right-2 bottom-1 text-4xl select-none pointer-events-none">
            🪔📱
          </div>
        </div>

      </div>

      <div className="px-4 py-2 space-y-6 max-w-lg mx-auto">
        
        {/* 3. 4 SQUIRCLE ACTION BUTTONS MATCHING REFERENCE IMAGE 2 */}
        <div className="pt-1">
          <div className="grid grid-cols-4 gap-x-2 text-center">
            {topActions.map((action) => {
              const Icon = action.icon;
              return (
                <button
                  key={action.id}
                  onClick={action.onClick}
                  className="w-full min-w-0 flex flex-col items-center group focus:outline-none active:scale-95 transition-transform"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#d3e3fd]/80 hover:bg-[#c2e7ff] flex items-center justify-center transition-colors shadow-2xs shrink-0">
                    <Icon className="w-6 h-6 text-[#0b57d0]" />
                  </div>
                  <span className="mt-2 text-xs font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f] leading-tight text-center max-w-[72px] block">
                    {action.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 4. TWO PILLS: BANK BALANCE & TRANSACTIONS (SEE ALL) MATCHING REFERENCE IMAGE 2 */}
        <div className="grid grid-cols-2 gap-3 pt-1">
          {/* Check Bank Balance Pill */}
          <button
            onClick={onOpenCheckBalance}
            className="p-3 rounded-full border border-[#c4c7c5]/60 hover:bg-[#f0f4f9] active:scale-95 transition-all flex items-center space-x-3 text-left"
          >
            <div className="w-9 h-9 rounded-full bg-[#edf2fa] flex items-center justify-center shrink-0">
              <Building2 className="w-5 h-5 text-[#0b57d0]" />
            </div>
            <div>
              <span className="text-[11px] font-['Google_Sans',sans-serif] text-[#444746] block leading-none">
                Bank balance
              </span>
              <span className="text-xs font-['Google_Sans',sans-serif] font-bold text-[#1f1f1f] block leading-tight mt-0.5">
                Check
              </span>
            </div>
          </button>

          {/* Transactions See All Pill */}
          <button
            onClick={onNavigateToHistory}
            className="p-3 rounded-full border border-[#c4c7c5]/60 hover:bg-[#f0f4f9] active:scale-95 transition-all flex items-center space-x-3 text-left group"
          >
            <div className="w-9 h-9 rounded-full bg-[#c4eed0]/50 flex items-center justify-center shrink-0">
              <History className="w-5 h-5 text-[#137333]" />
            </div>
            <div>
              <span className="text-[11px] font-['Google_Sans',sans-serif] text-[#444746] block leading-none">
                Transactions
              </span>
              <span className="text-xs font-['Google_Sans',sans-serif] font-bold text-[#1f1f1f] block leading-tight mt-0.5 group-hover:text-[#0b57d0]">
                See all
              </span>
            </div>
          </button>
        </div>

        {/* 5. UPI ID BAR */}
        <div className="flex items-center justify-between px-3.5 py-2 bg-[#f8fafd] border border-[#e0e2ec] rounded-full text-xs">
          <div className="flex items-center space-x-1.5 overflow-hidden pl-1">
            <span className="text-[#444746] font-medium font-['Google_Sans',sans-serif]">UPI ID:</span>
            <span className="font-semibold text-[#1f1f1f] truncate font-mono text-[11px]">
              {currentUser.upiId}
            </span>
          </div>
          <button
            onClick={handleCopyUpi}
            className="flex items-center space-x-1 px-2.5 py-1 bg-white hover:bg-gray-100 border border-[#c4c7c5] rounded-full text-[11px] font-medium font-['Google_Sans',sans-serif] text-[#0b57d0] transition-colors"
          >
            {copiedUpi ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        {/* 6. SEND MONEY SECTION MATCHING REFERENCE IMAGE 2 */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base sm:text-lg font-['Google_Sans',sans-serif] font-semibold text-[#1f1f1f]">
              Send money
            </h2>
          </div>

          <div className="grid grid-cols-4 gap-y-4 gap-x-2 text-center">
            {quickContacts.slice(0, 7).map((person) => (
              <button
                key={person.id}
                onClick={() => onOpenSendMoney(person)}
                className="w-full min-w-0 flex flex-col items-center group focus:outline-none active:scale-95 transition-transform"
              >
                <div className="relative shrink-0">
                  {person.avatar ? (
                    <img
                      src={person.avatar}
                      alt={person.name}
                      className="w-14 h-14 rounded-full object-cover border border-gray-200"
                    />
                  ) : (
                    <div 
                      className="w-14 h-14 rounded-full text-white font-['Google_Sans',sans-serif] font-bold text-xl flex items-center justify-center shadow-2xs"
                      style={{ backgroundColor: person.avatarBgHex || '#004ea8' }}
                    >
                      {person.initials}
                    </div>
                  )}
                </div>
                <span className="mt-1.5 w-full max-w-[72px] px-0.5 text-xs font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f] truncate text-center block leading-tight">
                  {person.name}
                </span>
              </button>
            ))}

            {/* More Button as 8th Item matching Reference Image 2 */}
            <button
              onClick={() => onOpenSendMoney(quickContacts[0])}
              className="w-full min-w-0 flex flex-col items-center group focus:outline-none active:scale-95 transition-transform"
            >
              <div className="w-14 h-14 rounded-full bg-white hover:bg-[#f0f4f9] border border-[#c4c7c5] flex items-center justify-center text-[#0b57d0] shrink-0 transition-colors">
                <ChevronDown className="w-6 h-6 stroke-[2.2]" />
              </div>
              <span className="mt-1.5 w-full max-w-[72px] px-0.5 text-xs font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f] truncate text-center block leading-tight">
                More
              </span>
            </button>
          </div>
        </div>

        {/* 7. BUSINESSES SECTION */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base sm:text-lg font-['Google_Sans',sans-serif] font-semibold text-[#1f1f1f]">
              Businesses
            </h2>
            <button
              onClick={() => alert("Explore All Businesses")}
              className="text-xs font-['Google_Sans',sans-serif] font-semibold text-[#0b57d0] flex items-center hover:underline"
            >
              <span>Explore</span>
              <ChevronRight className="w-4 h-4 ml-0.5" />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-y-4 gap-x-2 text-center">
            {businessesList.slice(0, 7).map((biz) => (
              <button
                key={biz.id}
                onClick={() => onOpenSendMoney({
                  name: biz.name,
                  upiId: biz.upiId,
                  category: biz.category,
                  isMerchant: true,
                  avatarBg: biz.bgColor,
                  initials: biz.logoText
                })}
                className="w-full min-w-0 flex flex-col items-center group focus:outline-none active:scale-95 transition-transform"
              >
                <div className={`w-14 h-14 rounded-full ${biz.bgColor} text-white font-bold text-base flex items-center justify-center shadow-xs shrink-0`}>
                  {biz.logoText}
                </div>
                <span className="mt-1.5 w-full max-w-[72px] px-0.5 text-xs font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f] truncate text-center block leading-tight">
                  {biz.name}
                </span>
              </button>
            ))}

            <button
              onClick={() => alert("More Businesses")}
              className="w-full min-w-0 flex flex-col items-center group focus:outline-none active:scale-95 transition-transform"
            >
              <div className="w-14 h-14 rounded-full bg-white hover:bg-[#f0f4f9] border border-[#c4c7c5] flex items-center justify-center text-[#0b57d0] shrink-0 transition-colors">
                <ChevronDown className="w-6 h-6 stroke-[2.2]" />
              </div>
              <span className="mt-1.5 w-full max-w-[72px] px-0.5 text-xs font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f] truncate text-center block leading-tight">
                More
              </span>
            </button>
          </div>
        </div>

        {/* 8. PROMOTIONS SECTION */}
        <div>
          <h2 className="text-base sm:text-lg font-['Google_Sans',sans-serif] font-semibold text-[#1f1f1f] mb-3">
            Promotions
          </h2>
          <div className="grid grid-cols-4 gap-y-3 gap-x-2 text-center">
            <button onClick={onOpenScratchCard} className="w-full min-w-0 flex flex-col items-center group active:scale-95 transition-transform">
              <RewardsVectorIcon className="w-14 h-14 shrink-0" />
              <span className="mt-1.5 w-full max-w-[72px] px-0.5 text-xs font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f] truncate block">Rewards</span>
              <span className="text-[10px] text-amber-600 font-semibold -mt-0.5 w-full truncate block">₹482 won</span>
            </button>

            <button onClick={() => alert("Offers: Flat ₹50 cashback on Zomato, 10% on Myntra")} className="w-full min-w-0 flex flex-col items-center group active:scale-95 transition-transform">
              <OffersVectorIcon className="w-14 h-14 shrink-0" />
              <span className="mt-1.5 w-full max-w-[72px] px-0.5 text-xs font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f] truncate block">Offers</span>
            </button>

            <button onClick={() => alert("Invite friends & get ₹201 on first payment")} className="w-full min-w-0 flex flex-col items-center group active:scale-95 transition-transform">
              <ReferralsVectorIcon className="w-14 h-14 shrink-0" />
              <span className="mt-1.5 w-full max-w-[72px] px-0.5 text-xs font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f] truncate block">Referrals</span>
              <span className="text-[10px] text-emerald-700 font-semibold -mt-0.5 w-full truncate block">Get ₹201</span>
            </button>

            <button onClick={() => alert("Indi-Home: Complete actions to build houses & win cashback")} className="w-full min-w-0 flex flex-col items-center group active:scale-95 transition-transform">
              <IndiHomeVectorIcon className="w-14 h-14 shrink-0" />
              <span className="mt-1.5 w-full max-w-[72px] px-0.5 text-xs font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f] truncate block">Indi-Home</span>
            </button>
          </div>
        </div>

        {/* 9. MANAGE YOUR MONEY */}
        <div>
          <h2 className="text-xl font-['Google_Sans',sans-serif] font-bold text-[#1f1f1f] mb-2">
            Manage your money
          </h2>

          <div className="space-y-0.5">
            <button
              onClick={onOpenCheckBalance}
              className="w-full py-3.5 px-2 flex items-center justify-between hover:bg-[#f0f4f9] rounded-xl transition-colors text-left"
            >
              <div className="flex items-center space-x-4">
                <Building2 className="w-6 h-6 text-[#0b57d0]" />
                <span className="text-sm font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f]">Check bank balance</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#444746]" />
            </button>

            {/* SEE TRANSACTION HISTORY */}
            <button
              onClick={onNavigateToHistory}
              className="w-full py-3.5 px-2 flex items-center justify-between hover:bg-[#f0f4f9] rounded-xl transition-colors text-left"
            >
              <div className="flex items-center space-x-4">
                <History className="w-6 h-6 text-[#0b57d0]" />
                <span className="text-sm font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f]">See transaction history</span>
              </div>
              <ChevronRight className="w-5 h-5 text-[#444746]" />
            </button>

            <button
              onClick={() => alert(`Your CIBIL Score is ${currentUser.cibilScore} (Excellent).`)}
              className="w-full py-3.5 px-2 flex items-center justify-between hover:bg-[#f0f4f9] rounded-xl transition-colors text-left"
            >
              <div className="flex items-center space-x-4">
                <Gauge className="w-6 h-6 text-[#0b57d0]" />
                <span className="text-sm font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f]">Check your CIBIL score for free</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-xs font-semibold text-[#137333] bg-[#c4eed0]/50 px-2 py-0.5 rounded-full">
                  {currentUser.cibilScore}
                </span>
                <ChevronRight className="w-5 h-5 text-[#444746]" />
              </div>
            </button>
          </div>
        </div>

        {/* 10. GOOGLE PAY & NPCI FOOTER */}
        <div className="pt-6 pb-20 text-center text-xs text-[#444746] space-y-2 border-t border-[#e0e2ec]/60">
          <div className="flex items-center justify-center space-x-2">
            <GooglePayMark className="w-5 h-5" />
            <span className="font-['Google_Sans',sans-serif] font-bold text-sm tracking-tight text-[#1f1f1f]">Google Pay</span>
          </div>
          <p className="text-[11px] text-[#727775]">
            Google Pay uses UPI, a service developed by NPCI.
          </p>
        </div>

      </div>

      {/* 11. FLOATING SCAN QR PILL BUTTON MATCHING REFERENCE IMAGE 2 */}
      <div className="fixed sm:absolute bottom-6 left-1/2 -translate-x-1/2 z-40">
        <button
          onClick={onOpenScanQR}
          className="h-12 px-6 rounded-2xl bg-[#d3e3fd] hover:bg-[#c2e7ff] text-[#041e49] flex items-center space-x-2.5 shadow-lg border border-[#c2e7ff] active:scale-95 transition-all"
        >
          <ScanQRIcon className="w-5 h-5 text-[#041e49]" />
          <span className="font-['Google_Sans',sans-serif] font-bold text-sm">
            Scan QR
          </span>
        </button>
      </div>

    </div>
  );
};