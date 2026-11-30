import React from 'react';

/**
 * Authentic Google Pay Tez / Indian UPI Iconography
 * Exactly matching real Google Pay mobile application design
 */

export const ScanQRIcon = ({ className = "w-7 h-7" }) => (
  <svg viewBox="0 0 48 48" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 16V10C6 7.79086 7.79086 6 10 6H16" stroke="#0B57D0" strokeWidth="4" strokeLinecap="round" />
    <path d="M42 16V10C42 7.79086 40.2091 6 38 6H32" stroke="#0B57D0" strokeWidth="4" strokeLinecap="round" />
    <path d="M6 32V38C6 40.2091 7.79086 42 10 42H16" stroke="#0B57D0" strokeWidth="4" strokeLinecap="round" />
    <path d="M42 32V38C42 40.2091 40.2091 42 38 42H32" stroke="#0B57D0" strokeWidth="4" strokeLinecap="round" />
    {/* QR center pixels */}
    <rect x="13" y="13" width="7" height="7" rx="1.5" fill="#0B57D0" />
    <rect x="28" y="13" width="7" height="7" rx="1.5" fill="#0B57D0" />
    <rect x="13" y="28" width="7" height="7" rx="1.5" fill="#0B57D0" />
    <rect x="24" y="24" width="4" height="4" rx="1" fill="#EA4335" />
    <rect x="31" y="28" width="4" height="7" rx="1" fill="#34A853" />
    <rect x="24" y="31" width="4" height="4" rx="1" fill="#FBBC04" />
  </svg>
);

export const PayContactsIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#0B57D0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <line x1="19" y1="8" x2="19" y2="14" />
    <line x1="22" y1="11" x2="16" y2="11" />
  </svg>
);

export const PayPhoneIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#0B57D0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="3" />
    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
    <line x1="9" y1="6" x2="15" y2="6" />
    <line x1="9" y1="10" x2="15" y2="10" />
  </svg>
);

export const BankTransferIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#0B57D0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 21h18" />
    <path d="M3 10h18" />
    <path d="M12 3L2 10h20L12 3z" />
    <path d="M6 10v8" />
    <path d="M10 10v8" />
    <path d="M14 10v8" />
    <path d="M18 10v8" />
  </svg>
);

export const PayUpiIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#0B57D0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M16 8v5a3 3 0 0 0 6 0v-1a10 10 0 1 0-4 8" />
  </svg>
);

export const SelfTransferIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#0B57D0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21.5 2v6h-6" />
    <path d="M21.34 15.57a10 10 0 1 1-.57-8.38l5.67-5.19" />
  </svg>
);

export const PayBillsIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#0B57D0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <path d="M13 13l-3 4h4l-1 4" stroke="#EA4335" />
  </svg>
);

export const MobileRechargeIcon = ({ className = "w-6 h-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#0B57D0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="2" width="12" height="20" rx="2" />
    <path d="M12 18h.01" />
    <path d="M11 7l-2 3h3l-1 4" stroke="#FBBC04" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const RewardsVectorIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="30" fill="#E8F0FE" />
    {/* Trophy Cup */}
    <path d="M22 18h20v14c0 5.523-4.477 10-10 10s-10-4.477-10-10V18z" fill="#FBBC04" />
    <path d="M18 22h4v8h-4c-2.209 0-4-1.791-4-4s1.791-4 4-4z" fill="#F9AB00" />
    <path d="M42 22h4c2.209 0 4 1.791 4 4s-1.791 4-4 4h-4v-8z" fill="#F9AB00" />
    <path d="M30 42h4v6h-4z" fill="#EA4335" />
    <path d="M24 48h16v4H24z" fill="#34A853" />
    <circle cx="32" cy="28" r="3" fill="#FFFFFF" />
  </svg>
);

export const OffersVectorIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="30" fill="#FCE8E6" />
    <path d="M42 22l-14-6-10 10 16 16 14-6V22z" fill="#EA4335" />
    <circle cx="24" cy="24" r="3" fill="#FFFFFF" />
    <path d="M30 38l6-6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const ReferralsVectorIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="30" fill="#E6F4EA" />
    <rect x="20" y="26" width="24" height="20" rx="3" fill="#34A853" />
    <rect x="18" y="22" width="28" height="6" rx="2" fill="#1E8E3E" />
    <path d="M32 22v24" stroke="#FFFFFF" strokeWidth="3" />
    <path d="M26 18c0-3 3-5 6-2 3-3 6-1 6 2s-6 4-6 4-6-1-6-4z" fill="#FBBC04" />
  </svg>
);

export const IndiHomeVectorIcon = ({ className = "w-10 h-10" }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="32" cy="32" r="30" fill="#FEF7E0" />
    <path d="M32 16L18 28v18h28V28L32 16z" fill="#4285F4" />
    <rect x="28" y="34" width="8" height="12" fill="#FBBC04" />
    <polygon points="32,22 36,26 28,26" fill="#EA4335" />
  </svg>
);

export const UpiLogo = ({ className = "h-4" }) => (
  <div className={`inline-flex items-center space-x-1 select-none ${className}`}>
    <span className="font-extrabold tracking-tighter text-[#0b57d0] text-sm italic font-sans">
      UPI
    </span>
    <div className="w-1.5 h-1.5 rounded-full bg-[#34A853]" />
  </div>
);
