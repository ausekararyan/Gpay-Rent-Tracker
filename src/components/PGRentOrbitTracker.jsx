import React, { useState } from 'react';
import { 
  ArrowLeft, Bell, Check, AlertCircle, Clock, Send, MessageCircle, 
  Sparkles, CheckCircle2, ChevronRight, X, Flame
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { pgInfo, initialTenants } from '../data/mockData';
import { GooglePayLogo } from './GooglePayLogo';

// ========================================================
// BESPOKE APARTMENT WINDOWS SVG ASSETS (Matching User Reference Image)
// ========================================================

const LitApartmentWindowSVG = ({ className = "w-28 h-26" }) => (
  <svg viewBox="0 0 100 95" className={className} fill="none">
    <defs>
      <radialGradient id="roomGlowGrad" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#fffdf0" />
        <stop offset="25%" stopColor="#fef08a" />
        <stop offset="60%" stopColor="#f59e0b" />
        <stop offset="85%" stopColor="#b45309" />
        <stop offset="100%" stopColor="#78350f" />
      </radialGradient>
      <linearGradient id="windowTrimGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#cbd5e1" />
        <stop offset="100%" stopColor="#94a3b8" />
      </linearGradient>
      <linearGradient id="windowWoodFrame" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#b45309" />
        <stop offset="100%" stopColor="#78350f" />
      </linearGradient>
      <linearGradient id="glassReflection" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
        <stop offset="35%" stopColor="#ffffff" stopOpacity="0.08" />
        <stop offset="70%" stopColor="#ffffff" stopOpacity="0" />
      </linearGradient>
    </defs>
    {/* Outer Masonry Facade */}
    <rect x="6" y="6" width="88" height="83" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
    {/* Lintel */}
    <path d="M 8 10 L 92 10 L 88 15 L 12 15 Z" fill="url(#windowTrimGrad)" />
    {/* Wood Frame */}
    <rect x="12" y="15" width="76" height="66" rx="3" fill="url(#windowWoodFrame)" stroke="#451a03" strokeWidth="1" />
    {/* Lit Room Interior */}
    <rect x="16" y="19" width="68" height="58" rx="2" fill="url(#roomGlowGrad)" />
    {/* Draped Curtains */}
    <path d="M 16 19 Q 24 38 20 60 Q 17 38 16 19 Z" fill="#92400e" fillOpacity="0.85" />
    <path d="M 84 19 Q 76 38 80 60 Q 83 38 84 19 Z" fill="#92400e" fillOpacity="0.85" />
    {/* Desk silhouette & lamp */}
    <rect x="18" y="68" width="64" height="9" rx="1" fill="#451a03" fillOpacity="0.85" />
    <circle cx="28" cy="65" r="2.5" fill="#fbbf24" fillOpacity="0.9" />
    {/* Mullions */}
    <rect x="48" y="19" width="4" height="58" fill="#291e10" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
    <rect x="16" y="46" width="68" height="4" fill="#291e10" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
    {/* Glass sheen */}
    <polygon points="18,21 44,21 24,70 18,70" fill="url(#glassReflection)" />
    <polygon points="52,21 74,21 54,70 52,70" fill="url(#glassReflection)" />
    {/* Sill */}
    <rect x="10" y="80" width="80" height="7" rx="2" fill="url(#windowTrimGrad)" stroke="#64748b" strokeWidth="0.8" />
    <line x1="12" y1="81" x2="88" y2="81" stroke="rgba(255,255,255,0.6)" strokeWidth="0.8" />
  </svg>
);

const DarkApartmentWindowSVG = ({ className = "w-28 h-26" }) => (
  <svg viewBox="0 0 100 95" className={className} fill="none">
    <defs>
      <linearGradient id="darkRoomGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#1e293b" />
        <stop offset="50%" stopColor="#0f172a" />
        <stop offset="100%" stopColor="#020617" />
      </linearGradient>
      <linearGradient id="coldTrimGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#cbd5e1" />
        <stop offset="100%" stopColor="#94a3b8" />
      </linearGradient>
    </defs>
    <rect x="6" y="6" width="88" height="83" rx="6" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1.5" />
    <path d="M 8 10 L 92 10 L 88 15 L 12 15 Z" fill="url(#coldTrimGrad)" />
    <rect x="12" y="15" width="76" height="66" rx="3" fill="#334155" stroke="#1e293b" strokeWidth="1" />
    <rect x="16" y="19" width="68" height="58" rx="2" fill="url(#darkRoomGrad)" />
    <polygon points="18,21 40,21 24,70 18,70" fill="rgba(255,255,255,0.08)" />
    <rect x="48" y="19" width="4" height="58" fill="#0f172a" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
    <rect x="16" y="46" width="68" height="4" fill="#0f172a" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" />
    <rect x="10" y="80" width="80" height="7" rx="2" fill="url(#coldTrimGrad)" stroke="#64748b" strokeWidth="0.8" />
  </svg>
);

const FieryApartmentWindowSVG = ({ className = "w-28 h-26" }) => (
  <svg viewBox="0 0 100 95" className={className} fill="none">
    <defs>
      <radialGradient id="fieryRoomGrad" cx="50%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#fff7ed" />
        <stop offset="30%" stopColor="#fed7aa" />
        <stop offset="65%" stopColor="#f97316" />
        <stop offset="85%" stopColor="#c2410c" />
        <stop offset="100%" stopColor="#7c2d12" />
      </radialGradient>
      <linearGradient id="warmTrimGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fed7aa" />
        <stop offset="100%" stopColor="#f97316" />
      </linearGradient>
    </defs>
    <rect x="6" y="6" width="88" height="83" rx="6" fill="#fff7ed" stroke="#fdba74" strokeWidth="1.5" />
    <path d="M 8 10 L 92 10 L 88 15 L 12 15 Z" fill="url(#warmTrimGrad)" />
    <rect x="12" y="15" width="76" height="66" rx="3" fill="#c2410c" stroke="#7c2d12" strokeWidth="1" />
    <rect x="16" y="19" width="68" height="58" rx="2" fill="url(#fieryRoomGrad)" />
    <circle cx="34" cy="34" r="2" fill="#fef08a" className="animate-ping" style={{ animationDuration: '2s' }} />
    <circle cx="68" cy="40" r="1.5" fill="#fde047" className="animate-pulse" />
    <circle cx="42" cy="62" r="2.2" fill="#ffedd5" />
    <rect x="48" y="19" width="4" height="58" fill="#291e10" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
    <rect x="16" y="46" width="68" height="4" fill="#291e10" stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
    <rect x="10" y="80" width="80" height="7" rx="2" fill="url(#warmTrimGrad)" stroke="#c2410c" strokeWidth="0.8" />
  </svg>
);

const GoogleWindowBeaconSVG = ({ isKnocking = false, className = "w-6 h-6" }) => (
  <svg viewBox="0 0 36 36" className={`${className} ${isKnocking ? 'animate-knock-tap' : ''}`} fill="none">
    <defs>
      <linearGradient id="beaconGoogleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="35%" stopColor="#34A853" />
        <stop offset="70%" stopColor="#FBBC05" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
    </defs>
    <circle cx="18" cy="18" r="16" stroke="url(#beaconGoogleGrad)" strokeWidth="2" strokeDasharray="3 3" className="animate-spin-orbit-slow" />
    <circle cx="18" cy="18" r="12" fill="url(#beaconGoogleGrad)" />
    <circle cx="18" cy="18" r="9" fill="#ffffff" />
    <text x="18" y="22" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#0b57d0" fontFamily="Google Sans">G</text>
  </svg>
);

// ========================================================
// BESPOKE SPICE SHELF SVG ASSETS (Matching User Reference Image)
// ========================================================

const GlassSpiceJarSVG = ({ type = "chili", glowColor = "#34A853", className = "w-16 h-22" }) => {
  return (
    <svg viewBox="0 0 70 95" className={`${className} filter drop-shadow-[0_0_8px_${glowColor}]`} fill="none">
      <defs>
        <linearGradient id="glassBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="20%" stopColor="#ffffff" stopOpacity="0.08" />
          <stop offset="75%" stopColor="#ffffff" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.35" />
        </linearGradient>

        <linearGradient id="metalLidGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="35%" stopColor="#f8fafc" />
          <stop offset="70%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>

        <radialGradient id="chiliGrad" cx="50%" cy="60%" r="65%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="45%" stopColor="#dc2626" />
          <stop offset="85%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#450a0a" />
        </radialGradient>

        <radialGradient id="turmericGrad" cx="50%" cy="60%" r="65%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="45%" stopColor="#eab308" />
          <stop offset="85%" stopColor="#ca8a04" />
          <stop offset="100%" stopColor="#854d0e" />
        </radialGradient>

        <radialGradient id="cardamomGrad" cx="50%" cy="60%" r="65%">
          <stop offset="0%" stopColor="#bef264" />
          <stop offset="40%" stopColor="#84cc16" />
          <stop offset="80%" stopColor="#4d7c0f" />
          <stop offset="100%" stopColor="#1a2e05" />
        </radialGradient>

        <radialGradient id="seedsGrad" cx="50%" cy="60%" r="65%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="45%" stopColor="#d97706" />
          <stop offset="85%" stopColor="#b45309" />
          <stop offset="100%" stopColor="#451a03" />
        </radialGradient>
      </defs>

      {/* Jar Outer Glass Contour */}
      <rect x="7" y="20" width="56" height="70" rx="9" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" />

      {/* Spice Fill */}
      {type === 'chili' && (
        <g>
          <rect x="9" y="24" width="52" height="64" rx="7" fill="url(#chiliGrad)" />
          <circle cx="18" cy="35" r="1.5" fill="#fca5a5" fillOpacity="0.8" />
          <circle cx="48" cy="42" r="1.8" fill="#7f1d1d" />
          <circle cx="28" cy="62" r="2" fill="#fecaca" fillOpacity="0.7" />
          <circle cx="42" cy="74" r="1.6" fill="#450a0a" />
          <circle cx="22" cy="80" r="1.8" fill="#f87171" fillOpacity="0.8" />
        </g>
      )}

      {type === 'turmeric' && (
        <g>
          <rect x="9" y="24" width="52" height="64" rx="7" fill="url(#turmericGrad)" />
          <ellipse cx="35" cy="48" rx="22" ry="16" fill="#fef08a" fillOpacity="0.3" />
        </g>
      )}

      {type === 'cardamom' && (
        <g>
          <rect x="9" y="24" width="52" height="64" rx="7" fill="url(#cardamomGrad)" />
          <ellipse cx="22" cy="36" rx="5" ry="3" transform="rotate(-25 22 36)" fill="#d9f99d" stroke="#365314" strokeWidth="0.8" />
          <ellipse cx="46" cy="42" rx="5" ry="3" transform="rotate(35 46 42)" fill="#a3e635" stroke="#365314" strokeWidth="0.8" />
          <ellipse cx="26" cy="58" rx="6" ry="3.5" transform="rotate(15 26 58)" fill="#d9f99d" stroke="#365314" strokeWidth="0.8" />
          <ellipse cx="44" cy="72" rx="5" ry="3" transform="rotate(-30 44 72)" fill="#a3e635" stroke="#365314" strokeWidth="0.8" />
        </g>
      )}

      {type === 'seeds' && (
        <g>
          <rect x="9" y="24" width="52" height="64" rx="7" fill="url(#seedsGrad)" />
          <circle cx="18" cy="34" r="1.8" fill="#fef08a" />
          <circle cx="34" cy="38" r="1.6" fill="#78350f" />
          <circle cx="50" cy="35" r="1.7" fill="#fde047" />
          <circle cx="22" cy="52" r="1.8" fill="#78350f" />
          <circle cx="48" cy="62" r="1.8" fill="#fef08a" />
          <circle cx="30" cy="78" r="1.7" fill="#78350f" />
          <circle cx="45" cy="80" r="1.8" fill="#fde047" />
        </g>
      )}

      {/* Glass Body Highlights & Shading */}
      <rect x="7" y="20" width="56" height="70" rx="9" fill="url(#glassBodyGrad)" />
      <path d="M 12 28 Q 14 55 12 82" stroke="#ffffff" strokeWidth="2.5" strokeOpacity="0.85" strokeLinecap="round" />
      <path d="M 58 32 Q 57 55 58 78" stroke="#ffffff" strokeWidth="1.2" strokeOpacity="0.4" strokeLinecap="round" />

      {/* Jar Neck / Screw Thread */}
      <rect x="18" y="14" width="34" height="7" rx="2" fill="#e2e8f0" stroke="rgba(0,0,0,0.15)" strokeWidth="0.8" />
      <line x1="20" y1="17.5" x2="50" y2="17.5" stroke="#94a3b8" strokeWidth="1" />

      {/* Metal Screw Lid */}
      <rect x="15" y="6" width="40" height="9" rx="3.5" fill="url(#metalLidGrad)" stroke="rgba(0,0,0,0.25)" strokeWidth="0.8" />
      <line x1="22" y1="8" x2="22" y2="13" stroke="#94a3b8" strokeWidth="0.8" />
      <line x1="35" y1="8" x2="35" y2="13" stroke="#ffffff" strokeWidth="0.8" />
      <line x1="48" y1="8" x2="48" y2="13" stroke="#94a3b8" strokeWidth="0.8" />
    </svg>
  );
};

const HorizontalGlassJarSVG = ({ className = "w-28 h-14" }) => (
  <svg viewBox="0 0 110 56" className={`${className} filter drop-shadow-md`} fill="none">
    <defs>
      <linearGradient id="horizGlass" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
        <stop offset="50%" stopColor="#1e293b" stopOpacity="0.6" />
        <stop offset="100%" stopColor="#0f172a" stopOpacity="0.8" />
      </linearGradient>
      <linearGradient id="horizLid" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#cbd5e1" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
    </defs>
    <rect x="8" y="10" width="76" height="38" rx="8" fill="url(#horizGlass)" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" />
    <line x1="16" y1="16" x2="76" y2="16" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.6" strokeLinecap="round" />
    <rect x="84" y="16" width="8" height="26" rx="2" fill="#64748b" stroke="rgba(0,0,0,0.2)" strokeWidth="0.8" />
    <rect x="92" y="14" width="10" height="30" rx="3" fill="url(#horizLid)" stroke="rgba(0,0,0,0.3)" strokeWidth="0.8" />
  </svg>
);

const SpillingSpiceJarSVG = ({ className = "w-32 h-16" }) => (
  <svg viewBox="0 0 130 65" className={`${className} filter drop-shadow-md`} fill="none">
    <defs>
      <linearGradient id="spillSpices" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#991b1b" />
        <stop offset="40%" stopColor="#ea580c" />
        <stop offset="80%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#fef08a" />
      </linearGradient>
    </defs>
    <rect x="6" y="14" width="72" height="38" rx="8" fill="#1e293b" fillOpacity="0.75" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
    <line x1="14" y1="20" x2="70" y2="20" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.5" strokeLinecap="round" />
    <rect x="8" y="24" width="68" height="26" rx="6" fill="#b45309" fillOpacity="0.9" />
    <rect x="78" y="18" width="8" height="30" rx="2" fill="#475569" stroke="rgba(0,0,0,0.2)" strokeWidth="0.8" />
    <path
      d="M 86 30 Q 100 24 116 35 Q 128 44 122 54 Q 105 58 86 46 Z"
      fill="url(#spillSpices)"
      className="filter drop-shadow-[0_0_8px_#f97316]"
    />
    <circle cx="102" cy="32" r="1.5" fill="#fef08a" className="animate-pulse" />
    <circle cx="118" cy="38" r="2" fill="#ffffff" className="animate-ping" style={{ animationDuration: '2s' }} />
    <circle cx="112" cy="48" r="1.5" fill="#fde047" />
    <circle cx="125" cy="50" r="1.2" fill="#ea580c" />
  </svg>
);

const MasalaSpoonSVG = ({ isScooping = false, className = "w-6 h-9" }) => (
  <svg viewBox="0 0 28 52" className={`${className} ${isScooping ? 'animate-spoon-nudge' : ''} filter drop-shadow-[0_0_8px_#00f5d4]`} fill="none">
    <defs>
      <linearGradient id="spoonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="35%" stopColor="#00f5d4" />
        <stop offset="70%" stopColor="#FBBC05" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
    </defs>
    <path d="M 12 4 Q 14 2 16 4 L 16 32 Q 14 34 12 34 Z" fill="url(#spoonGrad)" stroke="rgba(255,255,255,0.4)" strokeWidth="0.8" />
    <ellipse cx="14" cy="40" rx="8" ry="10" fill="url(#spoonGrad)" stroke="rgba(255,255,255,0.6)" strokeWidth="1" />
    <ellipse cx="14" cy="40" rx="5" ry="7" fill="#ffffff" fillOpacity="0.35" />
    <circle cx="14" cy="43" r="2.5" fill="#f59e0b" />
    <circle cx="12" cy="41" r="1" fill="#ef4444" />
  </svg>
);

// ========================================================
// BESPOKE CLOTHESLINE SVG ASSETS (Matching User Reference Image)
// ========================================================

const ClothespinPegSVG = ({ color = "#22d3ee", isGlowing = false, className = "w-4 h-7" }) => (
  <svg viewBox="0 0 24 48" className={`${className} ${isGlowing ? 'drop-shadow-[0_0_8px_#22d3ee]' : 'drop-shadow-xs'}`} fill="none">
    <defs>
      <linearGradient id={`pegGrad-${color}`} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor={color} stopOpacity="0.95" />
        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.6" />
        <stop offset="100%" stopColor={color} stopOpacity="0.95" />
      </linearGradient>
    </defs>
    {/* Left Leg */}
    <path d="M 6 4 L 10 4 L 9 22 L 7 44 L 4 44 L 6 22 Z" fill={`url(#pegGrad-${color})`} stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" />
    {/* Right Leg */}
    <path d="M 14 4 L 18 4 L 18 22 L 20 44 L 17 44 L 15 22 Z" fill={`url(#pegGrad-${color})`} stroke="rgba(0,0,0,0.18)" strokeWidth="0.8" />
    {/* Central Spring Coil */}
    <circle cx="12" cy="22" r="3.5" fill="#94a3b8" stroke="#475569" strokeWidth="1" />
    <circle cx="12" cy="22" r="1.5" fill="#f8fafc" />
  </svg>
);

const PoloShirtSVG = ({ color = "#60a5fa", accentColor = "#2563eb" }) => (
  <svg viewBox="0 0 100 95" className="w-16 h-16 drop-shadow-sm" fill="none">
    <defs>
      <linearGradient id="poloGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={color} />
        <stop offset="100%" stopColor={accentColor} />
      </linearGradient>
    </defs>
    {/* Sleeves */}
    <path d="M 28 14 L 6 30 L 14 44 L 28 32 Z" fill="url(#poloGrad)" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    <path d="M 72 14 L 94 30 L 86 44 L 72 32 Z" fill="url(#poloGrad)" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    {/* Body */}
    <path d="M 25 14 L 75 14 L 74 88 Q 50 92 26 88 Z" fill="url(#poloGrad)" stroke="rgba(0,0,0,0.15)" strokeWidth="1.2" />
    {/* White Polo Collar */}
    <path d="M 32 14 L 43 28 L 50 20 L 57 28 L 68 14 Q 50 10 32 14 Z" fill="#ffffff" fillOpacity="0.95" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
    {/* Button Placket */}
    <path d="M 47 22 L 53 22 L 53 42 L 47 42 Z" fill="#ffffff" fillOpacity="0.8" />
    <circle cx="50" cy="28" r="1.2" fill="#1e293b" />
    <circle cx="50" cy="36" r="1.2" fill="#1e293b" />
  </svg>
);

const CrewneckShirtSVG = ({ color = "#4ade80", accentColor = "#16a34a" }) => (
  <svg viewBox="0 0 100 95" className="w-16 h-16 drop-shadow-sm" fill="none">
    <defs>
      <linearGradient id="crewGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={color} />
        <stop offset="100%" stopColor={accentColor} />
      </linearGradient>
    </defs>
    {/* Sleeves */}
    <path d="M 26 14 L 5 30 L 13 43 L 26 31 Z" fill="url(#crewGrad)" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    <path d="M 74 14 L 95 30 L 87 43 L 74 31 Z" fill="url(#crewGrad)" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    {/* Body */}
    <path d="M 24 14 L 76 14 L 74 88 Q 50 92 26 88 Z" fill="url(#crewGrad)" stroke="rgba(0,0,0,0.15)" strokeWidth="1.2" />
    {/* Crew Collar */}
    <path d="M 38 14 Q 50 26 62 14 Q 50 20 38 14 Z" fill="#ffffff" fillOpacity="0.9" stroke="rgba(0,0,0,0.15)" strokeWidth="1" />
  </svg>
);

const KurtaTopSVG = ({ color = "#facc15", accentColor = "#d97706" }) => (
  <svg viewBox="0 0 100 95" className="w-16 h-16 drop-shadow-sm" fill="none">
    <defs>
      <linearGradient id="kurtaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={color} />
        <stop offset="100%" stopColor={accentColor} />
      </linearGradient>
    </defs>
    {/* Sleeves */}
    <path d="M 26 14 L 6 32 L 14 45 L 26 32 Z" fill="url(#kurtaGrad)" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    <path d="M 74 14 L 94 32 L 86 45 L 74 32 Z" fill="url(#kurtaGrad)" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    {/* Body */}
    <path d="M 24 14 L 76 14 L 75 90 Q 50 94 25 90 Z" fill="url(#kurtaGrad)" stroke="rgba(0,0,0,0.15)" strokeWidth="1.2" />
    {/* Mandarin V-slit */}
    <path d="M 40 14 L 50 26 L 60 14 Z" fill="#ffffff" fillOpacity="0.85" stroke="rgba(0,0,0,0.15)" strokeWidth="0.8" />
    <line x1="50" y1="26" x2="50" y2="40" stroke="rgba(0,0,0,0.2)" strokeWidth="1.5" strokeDasharray="2 2" />
  </svg>
);

const ScoopTopSVG = ({ color = "#f472b6", accentColor = "#db2777" }) => (
  <svg viewBox="0 0 100 95" className="w-16 h-16 drop-shadow-sm" fill="none">
    <defs>
      <linearGradient id="scoopGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={color} />
        <stop offset="100%" stopColor={accentColor} />
      </linearGradient>
    </defs>
    {/* Cap Sleeves */}
    <path d="M 26 14 L 8 28 L 16 38 L 27 28 Z" fill="url(#scoopGrad)" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    <path d="M 74 14 L 92 28 L 84 38 L 73 28 Z" fill="url(#scoopGrad)" stroke="rgba(0,0,0,0.1)" strokeWidth="1" />
    {/* Body with gentle flare */}
    <path d="M 25 14 L 75 14 Q 70 50 76 88 Q 50 92 24 88 Q 30 50 25 14 Z" fill="url(#scoopGrad)" stroke="rgba(0,0,0,0.15)" strokeWidth="1.2" />
    {/* Scoop Neck */}
    <path d="M 36 14 Q 50 30 64 14 Q 50 24 36 14 Z" fill="#ffffff" fillOpacity="0.8" />
  </svg>
);

const DampCharcoalShirtSVG = () => (
  <svg viewBox="0 0 100 95" className="w-16 h-16 opacity-90 drop-shadow-sm" fill="none">
    <defs>
      <linearGradient id="dampGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="60%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
    </defs>
    {/* Sleeves */}
    <path d="M 26 14 L 6 30 L 14 43 L 26 31 Z" fill="url(#dampGrad)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
    <path d="M 74 14 L 94 30 L 86 43 L 74 31 Z" fill="url(#dampGrad)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
    {/* Body */}
    <path d="M 24 14 L 76 14 L 74 88 Q 50 92 26 88 Z" fill="url(#dampGrad)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
    {/* Damp Water Ripple */}
    <path d="M 26 52 Q 50 62 74 52 L 74 88 Q 50 92 26 88 Z" fill="#020617" fillOpacity="0.4" />
    {/* Collar */}
    <path d="M 38 14 Q 50 26 62 14 Z" fill="#1e293b" stroke="rgba(255,255,255,0.1)" strokeWidth="0.8" />
  </svg>
);

const WrinkledLaundryPuddleSVG = ({ className = "w-20 h-10" }) => (
  <svg viewBox="0 0 120 60" className={`${className} drop-shadow-md`} fill="none">
    <defs>
      <linearGradient id="puddleCloth" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="60%" stopColor="#334155" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
    </defs>
    {/* Wrinkled heap silhouette */}
    <path
      d="M 10 45 Q 25 25 45 32 Q 60 18 80 28 Q 100 22 112 44 Q 95 56 60 52 Q 25 56 10 45 Z"
      fill="url(#puddleCloth)"
      stroke="rgba(255,255,255,0.15)"
      strokeWidth="1.2"
    />
    {/* Fold highlights */}
    <path d="M 28 35 Q 45 42 65 34" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M 55 30 Q 75 40 95 32" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeLinecap="round" />
    {/* Water puddles */}
    <ellipse cx="60" cy="53" rx="45" ry="4" fill="#38bdf8" fillOpacity="0.25" />
    <circle cx="108" cy="48" r="2" fill="#38bdf8" fillOpacity="0.8" />
    <circle cx="12" cy="50" r="1.5" fill="#38bdf8" fillOpacity="0.8" />
  </svg>
);

// ========================================================
// BESPOKE SWITCHBOARD SVG ASSETS (Matching User Reference Image)
// ========================================================

const ModularSwitchOnSVG = ({ glowColor = "#22c55e", accentColor = "#16a34a", className = "w-16 h-24" }) => (
  <svg viewBox="0 0 66 94" className={`${className} filter drop-shadow-[0_0_8px_${glowColor}]`} fill="none">
    <defs>
      <linearGradient id={`plateGrad-${glowColor.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="60%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#e2e8f0" />
      </linearGradient>
      <linearGradient id={`rockerGrad-${glowColor.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="45%" stopColor="#f1f5f9" />
        <stop offset="100%" stopColor="#cbd5e1" />
      </linearGradient>
      <radialGradient id={`halo-${glowColor.replace('#', '')}`} cx="50%" cy="65%" r="60%">
        <stop offset="0%" stopColor={glowColor} stopOpacity="0.4" />
        <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
      </radialGradient>
    </defs>
    
    {/* Outer Modular Faceplate with Bevel & Shadow */}
    <rect x="3" y="3" width="60" height="88" rx="10" fill={`url(#plateGrad-${glowColor.replace('#', '')})`} stroke="#cbd5e1" strokeWidth="1.2" />
    <rect x="5" y="5" width="56" height="84" rx="8" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.8" />
    
    {/* Ambient Glow behind Rocker */}
    <ellipse cx="33" cy="64" rx="25" ry="22" fill={`url(#halo-${glowColor.replace('#', '')})`} />

    {/* Cavity / Inset Socket Frame */}
    <rect x="9" y="32" width="48" height="52" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
    
    {/* 3D Tactile Rocker Switch Pressed into 'ON' position */}
    <rect x="11" y="34" width="44" height="48" rx="5" fill={`url(#rockerGrad-${glowColor.replace('#', '')})`} stroke="#64748b" strokeWidth="0.8" />
    
    {/* Upper Bevel (Recessed / Tipped Inward) */}
    <polygon points="11,34 55,34 51,44 15,44" fill="#94a3b8" fillOpacity="0.35" />
    
    {/* Lower Face (Protruding Forward in ON state) */}
    <polygon points="11,80 55,80 55,44 11,44" fill="#f8fafc" />
    
    {/* Embossed Bold "ON" Text */}
    <text x="33" y="58" textAnchor="middle" fill="#1e293b" fontSize="11" fontWeight="800" fontFamily="Google Sans">
      ON
    </text>
    
    {/* Luminous Vertical Neon Power Indicator Bar */}
    <rect x="31" y="63" width="4" height="11" rx="2" fill={glowColor} stroke={accentColor} strokeWidth="0.5" />
    <circle cx="33" cy="68.5" r="1.2" fill="#ffffff" />
  </svg>
);

const ModularSwitchOffHorizontalSVG = ({ className = "w-32 h-16" }) => (
  <svg viewBox="0 0 110 56" className={`${className} filter drop-shadow-md`} fill="none">
    <defs>
      <linearGradient id="offPlateGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="60%" stopColor="#f1f5f9" />
        <stop offset="100%" stopColor="#e2e8f0" />
      </linearGradient>
      <linearGradient id="offRockerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#e2e8f0" />
        <stop offset="100%" stopColor="#cbd5e1" />
      </linearGradient>
    </defs>
    
    {/* Outer Modular Faceplate */}
    <rect x="4" y="4" width="102" height="48" rx="10" fill="url(#offPlateGrad)" stroke="#cbd5e1" strokeWidth="1.2" />
    <rect x="6" y="6" width="98" height="44" rx="8" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.7" />
    
    {/* Right-hand side Socket Cavity */}
    <rect x="48" y="10" width="50" height="36" rx="6" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="0.8" />
    
    {/* Recessed Rocker in 'OFF' position */}
    <rect x="50" y="12" width="46" height="32" rx="5" fill="url(#offRockerGrad)" stroke="#94a3b8" strokeWidth="0.8" />
    
    {/* Bottom Bevel (Recessed) */}
    <polygon points="50,40 96,40 92,44 54,44" fill="#64748b" fillOpacity="0.35" />
    
    {/* Embossed Bold "OFF" Text */}
    <text x="73" y="27" textAnchor="middle" fill="#64748b" fontSize="10" fontWeight="800" fontFamily="Google Sans">
      OFF
    </text>
    
    {/* Horizontal Muted Power Bar Notch */}
    <rect x="67" y="32" width="12" height="3" rx="1.5" fill="#94a3b8" />
  </svg>
);

const ModularSwitchFieryHorizontalSVG = ({ className = "w-32 h-16" }) => (
  <svg viewBox="0 0 110 56" className={`${className} filter drop-shadow-[0_0_10px_rgba(245,158,11,0.45)]`} fill="none">
    <defs>
      <linearGradient id="fieryPlateGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fffbeb" />
        <stop offset="60%" stopColor="#fef3c7" />
        <stop offset="100%" stopColor="#fde68a" />
      </linearGradient>
      <linearGradient id="fieryRockerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fef3c7" />
        <stop offset="100%" stopColor="#fde68a" />
      </linearGradient>
      <radialGradient id="sparkHalo" cx="73%" cy="50%" r="55%">
        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
      </radialGradient>
    </defs>
    
    {/* Outer Faceplate with Amber Border */}
    <rect x="4" y="4" width="102" height="48" rx="10" fill="url(#fieryPlateGrad)" stroke="#f59e0b" strokeWidth="1.4" />
    <rect x="6" y="6" width="98" height="44" rx="8" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.8" />
    
    {/* Amber Electrical Glow Area */}
    <ellipse cx="73" cy="28" rx="24" ry="18" fill="url(#sparkHalo)" />
    
    {/* Socket Cavity */}
    <rect x="48" y="10" width="50" height="36" rx="6" fill="#fef3c7" stroke="#d97706" strokeWidth="0.8" />
    
    {/* Recessed Rocker */}
    <rect x="50" y="12" width="46" height="32" rx="5" fill="url(#fieryRockerGrad)" stroke="#b45309" strokeWidth="0.8" />
    
    {/* Embossed "OFF" with amber tint */}
    <text x="73" y="27" textAnchor="middle" fill="#b45309" fontSize="10" fontWeight="800" fontFamily="Google Sans">
      OFF
    </text>
    
    {/* Glowing Orange Bar Notch */}
    <rect x="67" y="32" width="12" height="3" rx="1.5" fill="#f59e0b" />
    
    {/* Floating Sparks */}
    <circle cx="95" cy="12" r="1.5" fill="#f59e0b" className="animate-ping" style={{ animationDuration: '2s' }} />
    <circle cx="48" cy="44" r="1.2" fill="#ef4444" className="animate-pulse" />
    <circle cx="98" cy="42" r="1" fill="#fde047" />
  </svg>
);

// ========================================================
// BESPOKE KITES SVG ASSETS (Matching User Reference Image)
// ========================================================

const DiamondKiteSVG = ({ 
  primaryColor = "#22c55e", 
  secondaryColor = "#06b6d4", 
  tailColor = "#38bdf8", 
  className = "w-16 h-20" 
}) => (
  <svg viewBox="0 0 80 100" className={`${className} filter drop-shadow-[0_4px_12px_rgba(0,0,0,0.12)]`} fill="none">
    <defs>
      <linearGradient id={`kiteGrad-${primaryColor.replace('#', '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={primaryColor} />
        <stop offset="60%" stopColor={secondaryColor} />
        <stop offset="100%" stopColor={primaryColor} />
      </linearGradient>
      <linearGradient id={`tailGrad-${tailColor.replace('#', '')}`} x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={tailColor} />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.2" />
      </linearGradient>
    </defs>
    
    {/* Tail Streamer Ribbon */}
    <path 
      d="M 40 78 Q 32 88 44 94 Q 40 98 38 100" 
      stroke={`url(#tailGrad-${tailColor.replace('#', '')})`} 
      strokeWidth="2" 
      strokeLinecap="round" 
      fill="none" 
    />
    {/* Tail Triangular Fin */}
    <polygon points="40,78 33,86 47,86" fill={tailColor} />

    {/* Diamond Paper Body */}
    <polygon 
      points="40,6 74,38 40,78 6,38" 
      fill={`url(#kiteGrad-${primaryColor.replace('#', '')})`} 
      stroke="rgba(255,255,255,0.7)" 
      strokeWidth="1.2" 
    />
    
    {/* Left facet subtle shading */}
    <polygon points="40,6 6,38 40,78" fill="#000000" fillOpacity="0.08" />

    {/* Traditional Bamboo Sticks */}
    {/* 1. Vertical Spine Stick */}
    <line x1="40" y1="4" x2="40" y2="80" stroke="#78350f" strokeWidth="1.4" strokeLinecap="round" />
    {/* 2. Horizontal Curved Bow Stick */}
    <path d="M 6 38 Q 40 18 74 38" stroke="#78350f" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    
    {/* Paper Corner Reinforcements */}
    <polygon points="40,6 36,12 44,12" fill="#ffffff" fillOpacity="0.8" />
    <polygon points="6,38 12,34 12,42" fill="#ffffff" fillOpacity="0.8" />
    <polygon points="74,38 68,34 68,42" fill="#ffffff" fillOpacity="0.8" />
  </svg>
);

const GroundedDarkKiteSVG = ({ className = "w-16 h-16" }) => (
  <svg viewBox="0 0 84 84" className={`${className} filter drop-shadow-md transform rotate-12`} fill="none">
    <defs>
      <linearGradient id="groundedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="60%" stopColor="#334155" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
    </defs>
    {/* Tangled Tail */}
    <path d="M 42 66 Q 28 72 36 82 Q 48 80 44 84" stroke="#94a3b8" strokeWidth="1.5" strokeDasharray="3 2" fill="none" />
    {/* Body */}
    <polygon points="42,8 72,36 42,66 12,36" fill="url(#groundedGrad)" stroke="#64748b" strokeWidth="1" />
    <line x1="42" y1="6" x2="42" y2="68" stroke="#0f172a" strokeWidth="1.2" />
    <path d="M 12 36 Q 42 20 72 36" stroke="#0f172a" strokeWidth="1.2" fill="none" />
    {/* Tear in paper */}
    <line x1="28" y1="30" x2="36" y2="44" stroke="#0f172a" strokeWidth="1" strokeDasharray="2 1" />
  </svg>
);

const UrgentPulsingKiteSVG = ({ className = "w-16 h-20" }) => (
  <svg viewBox="0 0 80 100" className={`${className} filter drop-shadow-[0_0_12px_rgba(245,158,11,0.6)] animate-pulse`} fill="none">
    <defs>
      <linearGradient id="urgentKiteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="40%" stopColor="#f59e0b" />
        <stop offset="85%" stopColor="#ea580c" />
        <stop offset="100%" stopColor="#b45309" />
      </linearGradient>
    </defs>
    {/* Glowing Tail */}
    <path d="M 40 78 Q 48 88 36 94 Q 44 98 40 100" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    <polygon points="40,78 33,86 47,86" fill="#f59e0b" />
    {/* Body */}
    <polygon points="40,6 74,38 40,78 6,38" fill="url(#urgentKiteGrad)" stroke="#ffffff" strokeWidth="1.4" />
    <line x1="40" y1="4" x2="40" y2="80" stroke="#78350f" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M 6 38 Q 40 18 74 38" stroke="#78350f" strokeWidth="1.4" fill="none" strokeLinecap="round" />
    <circle cx="70" cy="30" r="1.5" fill="#ffffff" className="animate-ping" style={{ animationDuration: '2s' }} />
  </svg>
);

const KiteSpoolFirkiSVG = ({ isSpinning = false, className = "w-14 h-9" }) => (
  <svg viewBox="0 0 72 44" className={`${className} ${isSpinning ? 'animate-spool-spin' : ''} filter drop-shadow-md`} fill="none">
    <defs>
      <linearGradient id="rainbowManja" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="25%" stopColor="#34A853" />
        <stop offset="50%" stopColor="#FBBC05" />
        <stop offset="75%" stopColor="#EA4335" />
        <stop offset="100%" stopColor="#06b6d4" />
      </linearGradient>
      <linearGradient id="woodHandleGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#d97706" />
        <stop offset="50%" stopColor="#92400e" />
        <stop offset="100%" stopColor="#78350f" />
      </linearGradient>
    </defs>
    
    {/* Left Handle Spindle */}
    <rect x="2" y="19" width="10" height="6" rx="2" fill="url(#woodHandleGrad)" stroke="#451a03" strokeWidth="0.8" />
    
    {/* Right Handle Spindle */}
    <rect x="60" y="19" width="10" height="6" rx="2" fill="url(#woodHandleGrad)" stroke="#451a03" strokeWidth="0.8" />

    {/* Left Flanged Wooden Wheel Rim */}
    <ellipse cx="15" cy="22" rx="4" ry="17" fill="url(#woodHandleGrad)" stroke="#451a03" strokeWidth="1" />
    <line x1="15" y1="7" x2="15" y2="37" stroke="#fbbf24" strokeWidth="0.8" strokeOpacity="0.8" />

    {/* Cylindrical Spool Core with Rainbow Wound Thread */}
    <rect x="15" y="9" width="42" height="26" rx="2" fill="url(#rainbowManja)" stroke="rgba(0,0,0,0.15)" strokeWidth="0.8" />
    
    {/* Thread Wind Strands */}
    <line x1="22" y1="9" x2="22" y2="35" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.4" />
    <line x1="29" y1="9" x2="29" y2="35" stroke="rgba(0,0,0,0.2)" strokeWidth="0.8" />
    <line x1="36" y1="9" x2="36" y2="35" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.5" />
    <line x1="43" y1="9" x2="43" y2="35" stroke="rgba(0,0,0,0.2)" strokeWidth="0.8" />
    <line x1="50" y1="9" x2="50" y2="35" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.4" />

    {/* Highlights / Sheen across spool */}
    <rect x="15" y="12" width="42" height="4" fill="#ffffff" fillOpacity="0.3" />

    {/* Right Flanged Wooden Wheel Rim */}
    <ellipse cx="57" cy="22" rx="4" ry="17" fill="url(#woodHandleGrad)" stroke="#451a03" strokeWidth="1" />
    <line x1="57" y1="7" x2="57" y2="37" stroke="#fbbf24" strokeWidth="0.8" strokeOpacity="0.8" />

    {/* Loose Manja Thread trailing off spool */}
    <path d="M 50 10 Q 56 2 64 6" stroke="#FBBC05" strokeWidth="1.5" strokeLinecap="round" fill="none" />
  </svg>
);

// ========================================================
// BESPOKE CUTTING CHAI SVG ASSETS (Matching User Reference Image)
// ========================================================

const CuttingChaiGlassFullSVG = ({ glowColor = "#22c55e", className = "w-16 h-22" }) => (
  <svg viewBox="0 0 70 95" className={`${className} filter drop-shadow-[0_0_8px_${glowColor}]`} fill="none">
    <defs>
      {/* Karak Chai Tea Gradient */}
      <linearGradient id="karakChaiGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="12%" stopColor="#d97706" />
        <stop offset="50%" stopColor="#b45309" />
        <stop offset="100%" stopColor="#78350f" />
      </linearGradient>

      {/* Glass Body Specular Highlights */}
      <linearGradient id="glassFacetGrad" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
        <stop offset="15%" stopColor="#ffffff" stopOpacity="0.1" />
        <stop offset="50%" stopColor="#ffffff" stopOpacity="0.04" />
        <stop offset="85%" stopColor="#ffffff" stopOpacity="0.1" />
        <stop offset="100%" stopColor="#ffffff" stopOpacity="0.45" />
      </linearGradient>

      {/* Rim Glow */}
      <radialGradient id={`chaiRim-${glowColor.replace('#', '')}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={glowColor} stopOpacity="0.6" />
        <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Rising Hot Steam wafts */}
    <g className="animate-chai-steam pointer-events-none">
      <path d="M 28 14 Q 24 8 30 2 Q 36 -2 30 -6" stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
      <path d="M 42 16 Q 48 10 44 4 Q 40 -2 46 -6" stroke="rgba(255,255,255,0.65)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </g>

    {/* Glass Rim Halo */}
    <ellipse cx="35" cy="22" rx="28" ry="8" fill={`url(#chaiRim-${glowColor.replace('#', '')})`} />

    {/* Faceted Glass Body Silhouette (Tapered) */}
    <path
      d="M 12 22 L 20 86 Q 35 90 50 86 L 58 22 Q 35 18 12 22 Z"
      fill="#ffffff"
      fillOpacity="0.12"
      stroke="#cbd5e1"
      strokeWidth="1.2"
    />

    {/* Rich Hot Cutting Chai Liquid */}
    <path
      d="M 14 34 L 20 84 Q 35 88 50 84 L 56 34 Q 35 32 14 34 Z"
      fill="url(#karakChaiGrad)"
    />

    {/* Frothy Milk Foam Crema layer on top */}
    <ellipse cx="35" cy="34" rx="21" ry="5.5" fill="#fef08a" fillOpacity="0.9" />
    <ellipse cx="35" cy="34" rx="17" ry="4" fill="#ffffff" fillOpacity="0.5" />

    {/* Faceted Cutting Glass Vertical Grooves (Traditional Cutting Style) */}
    <line x1="22" y1="26" x2="26" y2="84" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.65" strokeLinecap="round" />
    <line x1="31" y1="27" x2="33" y2="85" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.3" strokeLinecap="round" />
    <line x1="39" y1="27" x2="37" y2="85" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.3" strokeLinecap="round" />
    <line x1="48" y1="26" x2="44" y2="84" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.65" strokeLinecap="round" />

    {/* Thick Glass Base */}
    <path d="M 19 82 L 21 89 Q 35 93 49 89 L 51 82 Z" fill="#e2e8f0" fillOpacity="0.6" stroke="#94a3b8" strokeWidth="0.8" />

    {/* Top Glass Rim Ring */}
    <ellipse cx="35" cy="22" rx="23" ry="5" fill="none" stroke="#ffffff" strokeWidth="1.8" strokeOpacity="0.95" />
    <ellipse cx="35" cy="22" rx="23" ry="5" fill="none" stroke={glowColor} strokeWidth="1" strokeOpacity="0.85" />
  </svg>
);

const CuttingChaiGlassEmptySVG = ({ className = "w-16 h-22" }) => (
  <svg viewBox="0 0 70 95" className={`${className} filter drop-shadow-md`} fill="none">
    {/* Tapered Faceted Body (Clear Glass, Dry) */}
    <path
      d="M 12 22 L 20 86 Q 35 90 50 86 L 58 22 Q 35 18 12 22 Z"
      fill="#f1f5f9"
      fillOpacity="0.4"
      stroke="#94a3b8"
      strokeWidth="1.2"
    />
    {/* Dry bottom stain */}
    <ellipse cx="35" cy="83" rx="14" ry="3.5" fill="#78350f" fillOpacity="0.35" />
    {/* Facets */}
    <line x1="22" y1="26" x2="26" y2="84" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.5" strokeLinecap="round" />
    <line x1="48" y1="26" x2="44" y2="84" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.5" strokeLinecap="round" />
    {/* Thick Base */}
    <path d="M 19 82 L 21 89 Q 35 93 49 89 L 51 82 Z" fill="#cbd5e1" fillOpacity="0.6" stroke="#64748b" strokeWidth="0.8" />
    {/* Top Rim */}
    <ellipse cx="35" cy="22" rx="23" ry="5" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
  </svg>
);

const CuttingChaiGlassUrgentSVG = ({ className = "w-16 h-22" }) => (
  <svg viewBox="0 0 70 95" className={`${className} filter drop-shadow-[0_0_10px_rgba(245,158,11,0.55)] animate-pulse`} fill="none">
    <defs>
      <radialGradient id="urgentChaiGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
      </radialGradient>
    </defs>
    {/* Glowing Rim Aura */}
    <ellipse cx="35" cy="22" rx="28" ry="8" fill="url(#urgentChaiGlow)" />
    {/* Body */}
    <path
      d="M 12 22 L 20 86 Q 35 90 50 86 L 58 22 Q 35 18 12 22 Z"
      fill="#fffbeb"
      fillOpacity="0.4"
      stroke="#f59e0b"
      strokeWidth="1.4"
    />
    {/* Low warm chai layer */}
    <path d="M 18 68 L 20 84 Q 35 88 50 84 L 52 68 Q 35 66 18 68 Z" fill="#d97706" fillOpacity="0.75" />
    <ellipse cx="35" cy="68" rx="17" ry="3.5" fill="#fbbf24" />
    {/* Facets */}
    <line x1="22" y1="26" x2="26" y2="84" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.7" strokeLinecap="round" />
    <line x1="48" y1="26" x2="44" y2="84" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.7" strokeLinecap="round" />
    {/* Sparks */}
    <circle cx="58" cy="26" r="1.5" fill="#f59e0b" className="animate-ping" style={{ animationDuration: '2s' }} />
    <circle cx="16" cy="48" r="1.2" fill="#ef4444" className="animate-pulse" />
    {/* Top Rim */}
    <ellipse cx="35" cy="22" rx="23" ry="5" fill="none" stroke="#f59e0b" strokeWidth="1.8" />
  </svg>
);

const GoogleChaiKetliSVG = ({ isPouring = false, className = "w-14 h-14" }) => (
  <svg viewBox="0 0 76 76" className={`${className} ${isPouring ? 'animate-kettle-pour' : ''} filter drop-shadow-md`} fill="none">
    <defs>
      <linearGradient id="kettleGoogleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="35%" stopColor="#34A853" />
        <stop offset="70%" stopColor="#FBBC05" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
      <linearGradient id="metalSpoutGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="50%" stopColor="#cbd5e1" />
        <stop offset="100%" stopColor="#64748b" />
      </linearGradient>
    </defs>
    
    {/* Overhead Arch Handle */}
    <path d="M 22 28 Q 20 6 38 6 Q 56 6 54 28" stroke="#334155" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    <path d="M 28 8 L 48 8" stroke="#94a3b8" strokeWidth="5.5" strokeLinecap="round" />

    {/* Long Spout (Left side for pouring) */}
    <path d="M 24 38 Q 12 34 6 24 Q 4 28 14 48 Q 20 54 26 52 Z" fill="url(#metalSpoutGrad)" stroke="#475569" strokeWidth="0.8" />
    
    {/* Kettle Lid & Knob */}
    <ellipse cx="38" cy="28" rx="14" ry="4" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
    <circle cx="38" cy="24" r="3" fill="#334155" stroke="#ffffff" strokeWidth="0.8" />

    {/* Rounded Bellied Kettle Body with Google Branding */}
    <path
      d="M 22 30 Q 14 46 20 62 Q 38 68 56 62 Q 62 46 54 30 Z"
      fill="url(#kettleGoogleGrad)"
      stroke="rgba(0,0,0,0.18)"
      strokeWidth="1.2"
    />
    
    {/* Specular Sheen */}
    <path d="M 26 34 Q 22 46 26 58" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeOpacity="0.6" />

    {/* Google "G" Emblem */}
    <circle cx="38" cy="46" r="9" fill="#ffffff" />
    <text x="38" y="50" textAnchor="middle" fill="#0b57d0" fontSize="11" fontWeight="bold" fontFamily="Google Sans">
      G
    </text>

    {/* Stream of Golden Chai pouring from spout when active */}
    {isPouring && (
      <g>
        <path d="M 6 24 Q -6 28 -12 44" stroke="#d97706" strokeWidth="3" strokeLinecap="round" fill="none" />
        <circle cx="-14" cy="48" r="2.5" fill="#fde047" className="animate-ping" />
      </g>
    )}
  </svg>
);

const ChaiWireRackSVG = ({ className = "w-full h-8" }) => (
  <svg viewBox="0 0 320 28" className={className} fill="none">
    <path d="M 10 16 L 310 16" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M 14 24 L 306 24" stroke="#cbd5e1" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="20" y1="12" x2="20" y2="26" stroke="#64748b" strokeWidth="1.8" />
    <line x1="95" y1="12" x2="95" y2="26" stroke="#64748b" strokeWidth="1.8" />
    <line x1="170" y1="12" x2="170" y2="26" stroke="#64748b" strokeWidth="1.8" />
    <line x1="245" y1="12" x2="245" y2="26" stroke="#64748b" strokeWidth="1.8" />
    <line x1="300" y1="12" x2="300" y2="26" stroke="#64748b" strokeWidth="1.8" />
  </svg>
);

// ========================================================
// BESPOKE BLOOMING FLOWERS SVG ASSETS (Matching User Reference Image)
// ========================================================

const MarigoldFlowerSVG = ({ className = "w-20 h-20" }) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-[0_4px_12px_rgba(245,158,11,0.4)] animate-flower-bloom`} fill="none">
    <defs>
      <radialGradient id="marigoldGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="35%" stopColor="#fbbf24" />
        <stop offset="70%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#d97706" />
      </radialGradient>
      <radialGradient id="marigoldOuter" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#f59e0b" />
        <stop offset="85%" stopColor="#ea580c" />
        <stop offset="100%" stopColor="#c2410c" />
      </radialGradient>
    </defs>
    
    {/* Floating Petal */}
    <path d="M 82 22 Q 92 20 88 28 Q 80 32 82 22 Z" fill="#f59e0b" className="animate-pulse" />
    
    {/* Outer Petal Ring (18 Petals) */}
    {[...Array(18)].map((_, i) => (
      <path
        key={`out-${i}`}
        d="M 50 10 Q 56 22 50 36 Q 44 22 50 10 Z"
        fill="url(#marigoldOuter)"
        transform={`rotate(${i * 20} 50 50)`}
      />
    ))}
    
    {/* Middle Petal Ring (18 Petals Offset) */}
    {[...Array(18)].map((_, i) => (
      <path
        key={`mid-${i}`}
        d="M 50 16 Q 55 26 50 38 Q 45 26 50 16 Z"
        fill="url(#marigoldGrad)"
        transform={`rotate(${i * 20 + 10} 50 50)`}
      />
    ))}

    {/* Inner Ruffled Ring (12 Petals) */}
    {[...Array(12)].map((_, i) => (
      <circle
        key={`inn-${i}`}
        cx="50"
        cy="24"
        r="4.5"
        fill="#fde047"
        transform={`rotate(${i * 30} 50 50)`}
      />
    ))}
    
    {/* Center Avatar Cavity */}
    <circle cx="50" cy="50" r="17" fill="#78350f" fillOpacity="0.2" />
  </svg>
);

const DaisyFlowerSVG = ({ className = "w-20 h-20" }) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-[0_0_12px_rgba(56,189,248,0.4)] animate-flower-bloom`} fill="none">
    <defs>
      <linearGradient id="daisyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="70%" stopColor="#f8fafc" />
        <stop offset="100%" stopColor="#e2e8f0" />
      </linearGradient>
      <radialGradient id="daisyHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
      </radialGradient>
    </defs>
    
    {/* Floating Petal */}
    <path d="M 88 44 Q 96 46 94 52 Q 86 54 88 44 Z" fill="#ffffff" className="animate-pulse" />
    
    {/* Cyan Ambient Aura */}
    <circle cx="50" cy="50" r="46" fill="url(#daisyHalo)" />
    
    {/* 20 Radiant White Petals */}
    {[...Array(20)].map((_, i) => (
      <path
        key={`daisy-${i}`}
        d="M 50 6 Q 54 24 50 40 Q 46 24 50 6 Z"
        fill="url(#daisyGrad)"
        stroke="#cbd5e1"
        strokeWidth="0.5"
        transform={`rotate(${i * 18} 50 50)`}
      />
    ))}
    
    {/* Center Golden Pistil Ring */}
    <circle cx="50" cy="50" r="18" fill="#fef08a" stroke="#eab308" strokeWidth="1" />
  </svg>
);

const PeachRoseFlowerSVG = ({ className = "w-20 h-20" }) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-[0_4px_12px_rgba(251,146,60,0.35)] animate-flower-bloom`} fill="none">
    <defs>
      <linearGradient id="peachGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#ffedd5" />
        <stop offset="50%" stopColor="#fed7aa" />
        <stop offset="100%" stopColor="#fb923c" />
      </linearGradient>
    </defs>
    
    {/* Floating Petal */}
    <path d="M 84 48 Q 90 54 86 60 Q 78 58 84 48 Z" fill="#fed7aa" className="animate-pulse" />

    {/* Concentric Swirling Rose Petals */}
    <path d="M 50 8 Q 85 10 90 45 Q 85 85 50 92 Q 15 85 10 45 Q 15 10 50 8 Z" fill="#fb923c" />
    <path d="M 50 14 Q 80 18 84 48 Q 80 80 50 86 Q 20 80 16 48 Q 20 18 50 14 Z" fill="url(#peachGrad)" />
    
    {/* Inner Layered Rose Flaps */}
    {[...Array(8)].map((_, i) => (
      <path
        key={`rose-${i}`}
        d="M 50 20 Q 72 26 68 50 Q 50 66 32 50 Q 28 26 50 20 Z"
        fill="#fdba74"
        fillOpacity="0.75"
        transform={`rotate(${i * 45} 50 50)`}
      />
    ))}
    <circle cx="50" cy="50" r="17" fill="#f97316" fillOpacity="0.2" />
  </svg>
);

const RedRoseFlowerSVG = ({ className = "w-20 h-20" }) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-[0_4px_14px_rgba(239,68,68,0.45)] animate-flower-bloom`} fill="none">
    <defs>
      <radialGradient id="redRoseGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#f87171" />
        <stop offset="45%" stopColor="#ef4444" />
        <stop offset="85%" stopColor="#dc2626" />
        <stop offset="100%" stopColor="#991b1b" />
      </radialGradient>
    </defs>
    
    {/* Falling Petal */}
    <path d="M 82 56 Q 92 62 86 70 Q 78 68 82 56 Z" fill="#ef4444" className="animate-pulse" />

    {/* Outer Wavy Rose Petals */}
    <path d="M 50 8 Q 90 12 92 48 Q 88 88 50 92 Q 12 88 8 48 Q 10 12 50 8 Z" fill="#991b1b" />
    <path d="M 50 14 Q 84 18 84 50 Q 82 82 50 86 Q 18 82 16 50 Q 16 18 50 14 Z" fill="url(#redRoseGrad)" />
    
    {/* Concentric Petal Cups */}
    {[...Array(10)].map((_, i) => (
      <path
        key={`red-${i}`}
        d="M 50 20 Q 70 26 66 50 Q 50 64 34 50 Q 30 26 50 20 Z"
        fill="#b91c1c"
        fillOpacity="0.8"
        transform={`rotate(${i * 36} 50 50)`}
      />
    ))}
    <circle cx="50" cy="50" r="17" fill="#450a0a" fillOpacity="0.3" />
  </svg>
);

const WiltedDarkFlowerSVG = ({ className = "w-18 h-18" }) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-md transform rotate-12`} fill="none">
    <defs>
      <linearGradient id="wiltedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="50%" stopColor="#334155" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
    </defs>
    
    {/* Dry Fallen Leaves */}
    <path d="M 20 84 Q 30 76 38 88" stroke="#64748b" strokeWidth="1.2" fill="none" />
    <path d="M 76 86 Q 84 80 88 90" stroke="#64748b" strokeWidth="1.2" fill="none" />

    {/* Shriveled Drooping Petals */}
    {[...Array(8)].map((_, i) => (
      <path
        key={`wilt-${i}`}
        d="M 50 22 Q 62 30 56 50 Q 50 60 44 50 Q 38 30 50 22 Z"
        fill="url(#wiltedGrad)"
        stroke="#1e293b"
        strokeWidth="0.8"
        transform={`rotate(${i * 45} 50 50)`}
      />
    ))}
    <circle cx="50" cy="50" r="17" fill="#0f172a" fillOpacity="0.4" />
  </svg>
);

const BuddingAmberFlowerSVG = ({ className = "w-20 h-20" }) => (
  <svg viewBox="0 0 100 100" className={`${className} filter drop-shadow-[0_0_14px_rgba(245,158,11,0.65)] animate-pulse`} fill="none">
    <defs>
      <radialGradient id="buddingGrad" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fffbeb" />
        <stop offset="40%" stopColor="#fde68a" />
        <stop offset="80%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#ea580c" />
      </radialGradient>
    </defs>
    
    {/* Amber Electrical Sparks */}
    <circle cx="82" cy="28" r="1.5" fill="#fde047" className="animate-ping" style={{ animationDuration: '2s' }} />
    <circle cx="20" cy="74" r="1.2" fill="#ef4444" className="animate-pulse" />

    {/* Lotus/Dahlia Pointed Glowing Petals */}
    {[...Array(12)].map((_, i) => (
      <path
        key={`bud-${i}`}
        d="M 50 10 L 58 34 L 50 48 L 42 34 Z"
        fill="url(#buddingGrad)"
        stroke="#ffffff"
        strokeWidth="0.8"
        transform={`rotate(${i * 30} 50 50)`}
      />
    ))}
    <circle cx="50" cy="50" r="17" fill="#78350f" fillOpacity="0.2" />
  </svg>
);

const GoogleWateringCanSVG = ({ isWatering = false, className = "w-10 h-10" }) => (
  <svg viewBox="0 0 64 64" className={`${className} ${isWatering ? 'animate-watering-can' : ''} filter drop-shadow-md`} fill="none">
    <defs>
      <linearGradient id="canGoogleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="35%" stopColor="#34A853" />
        <stop offset="70%" stopColor="#FBBC05" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
    </defs>
    
    {/* Top Overhead Arch Handle */}
    <path d="M 18 24 Q 18 10 32 10 Q 46 10 46 24" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    
    {/* Back Handle */}
    <path d="M 44 26 Q 54 34 44 48" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" fill="none" />

    {/* Long Spout (Left side for watering) */}
    <path d="M 20 38 L 8 26 L 6 30 L 18 44 Z" fill="#94a3b8" stroke="#475569" strokeWidth="0.8" />
    {/* Rose Head Sprinkler */}
    <ellipse cx="6" cy="27" rx="3" ry="5.5" transform="rotate(-30 6 27)" fill="#cbd5e1" stroke="#475569" strokeWidth="0.8" />

    {/* Watering Can Body */}
    <path
      d="M 18 26 L 46 26 L 44 52 Q 32 54 20 52 Z"
      fill="url(#canGoogleGrad)"
      stroke="rgba(0,0,0,0.15)"
      strokeWidth="1"
    />
    
    {/* White Specular Highlight */}
    <line x1="22" y1="29" x2="23" y2="49" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />

    {/* Water Droplets Spraying from Sprinkler */}
    {isWatering && (
      <g className="animate-water-drops">
        <circle cx="0" cy="22" r="1.5" fill="#38bdf8" />
        <circle cx="-4" cy="28" r="1.2" fill="#0284c7" />
        <circle cx="-8" cy="36" r="1.5" fill="#38bdf8" />
      </g>
    )}
  </svg>
);

// ========================================================
// BESPOKE CINEMA TICKETS SVG ASSETS (Matching User Reference Image)
// ========================================================

const RetroCinemaTicketSVG = ({ 
  primaryColor = "#22c55e", 
  accentColor = "#16a34a", 
  glowColor = "#22c55e", 
  ticketNumber = "09817",
  className = "w-36 h-20" 
}) => (
  <svg viewBox="0 0 140 76" className={`${className} filter drop-shadow-[0_0_8px_${glowColor}]`} fill="none">
    <defs>
      <linearGradient id={`ticketGrad-${primaryColor.replace('#', '')}`} x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={primaryColor} />
        <stop offset="100%" stopColor={accentColor} />
      </linearGradient>
    </defs>
    
    {/* Scalloped Ticket Silhouette with Left and Right Stub Cutouts */}
    <path
      d="M 12 4 
         L 128 4 
         Q 136 4 136 12 
         L 136 30 
         A 8 8 0 0 0 136 46 
         L 136 64 
         Q 136 72 128 72 
         L 12 72 
         Q 4 72 4 64 
         L 4 46 
         A 8 8 0 0 0 4 30 
         L 4 12 
         Q 4 4 12 4 Z"
      fill={`url(#ticketGrad-${primaryColor.replace('#', '')})`}
      stroke="#ffffff"
      strokeWidth="1.2"
    />

    {/* Inner Decorative Dashed Border */}
    <path
      d="M 14 8 
         L 126 8 
         L 126 28 
         A 6 6 0 0 0 126 48 
         L 126 68 
         L 14 68 
         L 14 48 
         A 6 6 0 0 0 14 28 
         L 14 8 Z"
      stroke="rgba(255,255,255,0.6)"
      strokeWidth="0.8"
      strokeDasharray="3 2"
      fill="none"
    />

    {/* Vertical Dashed Perforation Tear Line on Right Stub */}
    <line x1="102" y1="8" x2="102" y2="68" stroke="rgba(255,255,255,0.7)" strokeWidth="1" strokeDasharray="3 2" />

    {/* Barcode on the Stub */}
    <g transform="translate(108, 14)">
      <line x1="2" y1="0" x2="2" y2="40" stroke="#ffffff" strokeWidth="1.2" strokeOpacity="0.85" />
      <line x1="6" y1="0" x2="6" y2="40" stroke="#ffffff" strokeWidth="2" strokeOpacity="0.85" />
      <line x1="10" y1="0" x2="10" y2="40" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.85" />
      <line x1="14" y1="0" x2="14" y2="40" stroke="#ffffff" strokeWidth="2.5" strokeOpacity="0.85" />
      <line x1="18" y1="0" x2="18" y2="40" stroke="#ffffff" strokeWidth="1.2" strokeOpacity="0.85" />
      <text x="10" y="48" fill="#ffffff" fillOpacity="0.8" fontSize="6" fontFamily="monospace" textAnchor="middle">PAID</text>
    </g>

    {/* Left Admit One Stamped Text */}
    <g transform="translate(14, 22)">
      <text x="0" y="0" fill="#ffffff" fillOpacity="0.9" fontSize="8" fontWeight="bold" fontFamily="Google Sans" letterSpacing="1">
        ADMIT
      </text>
      <text x="0" y="10" fill="#ffffff" fillOpacity="0.9" fontSize="8" fontWeight="bold" fontFamily="Google Sans" letterSpacing="1">
        ONE
      </text>
      <text x="0" y="22" fill="#ffffff" fillOpacity="0.65" fontSize="6" fontFamily="monospace">
        NO.{ticketNumber}
      </text>
    </g>

    {/* Center Avatar Circle Ring Base */}
    <circle cx="68" cy="38" r="18" fill="#ffffff" fillOpacity="0.15" stroke="#ffffff" strokeWidth="1" strokeOpacity="0.8" />
  </svg>
);

const TornDarkTicketSVG = ({ className = "w-36 h-20" }) => (
  <svg viewBox="0 0 140 76" className={`${className} filter drop-shadow-md`} fill="none">
    <defs>
      <linearGradient id="tornGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#475569" />
        <stop offset="60%" stopColor="#334155" />
        <stop offset="100%" stopColor="#1e293b" />
      </linearGradient>
    </defs>
    
    {/* Jagged Torn Half Ticket */}
    <path
      d="M 12 6 
         L 92 6 
         L 86 18 L 94 28 L 84 38 L 92 48 L 82 58 L 90 70 
         L 12 70 
         Q 4 70 4 62 
         L 4 46 
         A 8 8 0 0 0 4 30 
         L 4 14 
         Q 4 6 12 6 Z"
      fill="url(#tornGrad)"
      stroke="#64748b"
      strokeWidth="1.2"
    />

    {/* Torn Confetti Paper Shreds */}
    <polygon points="98,10 106,8 102,16" fill="#475569" />
    <polygon points="104,24 114,20 108,30" fill="#334155" />
    <polygon points="96,44 104,40 100,52" fill="#1e293b" />
    <polygon points="102,62 112,58 106,68" fill="#475569" />

    {/* Dashed Border */}
    <path
      d="M 14 10 L 84 10 L 80 20 L 86 30 L 78 40 L 84 50 L 76 60 L 82 66 L 14 66 L 14 48 A 6 6 0 0 0 14 28 Z"
      stroke="rgba(255,255,255,0.2)"
      strokeWidth="0.8"
      strokeDasharray="2 2"
      fill="none"
    />

    {/* Micro text */}
    <text x="14" y="22" fill="#94a3b8" fontSize="7" fontWeight="bold" fontFamily="Google Sans">EXPIRED</text>
    <text x="14" y="32" fill="#94a3b8" fontSize="6" fontFamily="monospace">OVERDUE</text>

    {/* Avatar slot */}
    <circle cx="56" cy="38" r="17" fill="#0f172a" fillOpacity="0.3" stroke="#ef4444" strokeWidth="1" strokeDasharray="3 2" />
  </svg>
);

const BurningAmberTicketSVG = ({ className = "w-36 h-20" }) => (
  <svg viewBox="0 0 140 76" className={`${className} filter drop-shadow-[0_0_12px_rgba(245,158,11,0.55)] animate-pulse`} fill="none">
    <defs>
      <linearGradient id="burningGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fffbeb" />
        <stop offset="30%" stopColor="#fef3c7" />
        <stop offset="70%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#ea580c" />
      </linearGradient>
    </defs>
    
    {/* Ticket with Burning Sparkling Edge */}
    <path
      d="M 12 4 
         L 128 4 
         Q 136 4 136 12 
         L 136 30 
         A 8 8 0 0 0 136 46 
         L 136 64 
         Q 136 72 128 72 
         L 12 72 
         Q 4 72 4 64 
         L 4 46 
         A 8 8 0 0 0 4 30 
         L 4 12 
         Q 4 4 12 4 Z"
      fill="url(#burningGrad)"
      stroke="#f59e0b"
      strokeWidth="1.4"
    />

    {/* Sparks on Corner */}
    <circle cx="128" cy="10" r="1.5" fill="#fef08a" className="animate-ping" style={{ animationDuration: '2s' }} />
    <circle cx="132" cy="22" r="1.2" fill="#ffffff" />
    <circle cx="124" cy="62" r="1.5" fill="#fde047" className="animate-pulse" />

    {/* Dashed line */}
    <line x1="102" y1="8" x2="102" y2="68" stroke="#ffffff" strokeWidth="1" strokeDasharray="3 2" />

    {/* Admit one text */}
    <text x="16" y="24" fill="#b45309" fontSize="8" fontWeight="bold" fontFamily="Google Sans">DUE SOON</text>
    <text x="16" y="34" fill="#b45309" fontSize="6" fontFamily="monospace">VALIDATING</text>

    {/* Avatar slot */}
    <circle cx="68" cy="38" r="18" fill="#ffffff" fillOpacity="0.25" stroke="#f59e0b" strokeWidth="1.2" />
  </svg>
);

const GoogleTicketPuncherSVG = ({ isPunching = false, className = "w-8 h-8" }) => (
  <svg viewBox="0 0 48 48" className={`${className} ${isPunching ? 'animate-ticket-stamp' : ''} filter drop-shadow-md`} fill="none">
    <defs>
      <linearGradient id="punchGoogleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="35%" stopColor="#34A853" />
        <stop offset="70%" stopColor="#FBBC05" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
    </defs>
    
    {/* Outer Embossed Stamp Ring */}
    <circle cx="24" cy="24" r="22" fill="url(#punchGoogleGrad)" stroke="#ffffff" strokeWidth="1.5" />
    <circle cx="24" cy="24" r="18" fill="#ffffff" />
    <circle cx="24" cy="24" r="16" fill="url(#punchGoogleGrad)" fillOpacity="0.1" />

    {/* Center "G" Logo */}
    <text x="24" y="29" textAnchor="middle" fill="#0b57d0" fontSize="15" fontWeight="bold" fontFamily="Google Sans">
      G
    </text>

    {/* Stamp Punch Star Sparks */}
    {isPunching && (
      <g>
        <circle cx="6" cy="12" r="2" fill="#FBBC05" className="animate-ping" />
        <circle cx="42" cy="14" r="2" fill="#34A853" className="animate-ping" />
        <circle cx="40" cy="36" r="2" fill="#EA4335" className="animate-ping" />
      </g>
    )}
  </svg>
);

// ========================================================
// BESPOKE KEY HOLDER TRACKER SVG ASSETS (Matching User Reference Image)
// ========================================================

const KeyHolderRackSVG = ({ className = "w-full h-8" }) => (
  <svg viewBox="0 0 320 28" className={className} fill="none">
    <defs>
      <linearGradient id="keyRackBarGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="50%" stopColor="#1e293b" />
        <stop offset="100%" stopColor="#0f172a" />
      </linearGradient>
      <linearGradient id="keyHookChromeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="50%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
    </defs>
    
    {/* Wall-Mount Back Plate / Rail */}
    <rect x="8" y="4" width="304" height="10" rx="5" fill="url(#keyRackBarGrad)" stroke="#475569" strokeWidth="1" />
    
    {/* Metallic Highlight on top rim */}
    <line x1="14" y1="5.5" x2="306" y2="5.5" stroke="rgba(255,255,255,0.45)" strokeWidth="0.8" strokeLinecap="round" />
    
    {/* Screw Mount Caps on left and right */}
    <circle cx="16" cy="9" r="2.5" fill="#64748b" stroke="#1e293b" strokeWidth="0.8" />
    <circle cx="304" cy="9" r="2.5" fill="#64748b" stroke="#1e293b" strokeWidth="0.8" />
    <line x1="14.5" y1="9" x2="17.5" y2="9" stroke="#1e293b" strokeWidth="0.8" />
    <line x1="302.5" y1="9" x2="305.5" y2="9" stroke="#1e293b" strokeWidth="0.8" />

    {/* 4 Curved Chrome Hooks for the 4 Paid Keys: X positions = 42, 120, 198, 276 */}
    {[42, 120, 198, 276].map((x, idx) => (
      <g key={idx}>
        {/* Peg collar mount */}
        <rect x={x - 2.5} y="11" width="5" height="5" rx="1.2" fill="url(#keyHookChromeGrad)" stroke="#334155" strokeWidth="0.6" />
        {/* Curved hook arm */}
        <path 
          d={`M ${x} 14 C ${x} 22, ${x + 8} 24, ${x + 8} 19`} 
          stroke="url(#keyHookChromeGrad)" 
          strokeWidth="2.5" 
          strokeLinecap="round" 
          fill="none" 
        />
        {/* Hook sphere tip */}
        <circle cx={x + 8} cy="19" r="1.8" fill="#e2e8f0" stroke="#475569" strokeWidth="0.5" />
      </g>
    ))}
  </svg>
);

const KeyFobSVG = ({
  primaryColor = "#22c55e",
  accentColor = "#16a34a",
  glowColor = "#22c55e",
  isOverdue = false,
  className = "w-[66px] h-[92px]"
}) => {
  const safeId = primaryColor.replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg viewBox="0 0 68 96" className={className} fill="none">
      <defs>
        <linearGradient id={`keyFobGrad-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primaryColor} />
          <stop offset="100%" stopColor={accentColor} />
        </linearGradient>
        <filter id={`keyGlow-${safeId}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor={glowColor} floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Chrome Split Ring at Top (Attaches to rack hook) */}
      <circle cx="34" cy="12" r="9" stroke="#94a3b8" strokeWidth="2.4" fill="none" />
      <circle cx="34" cy="12" r="9" stroke="#f8fafc" strokeWidth="0.8" strokeDasharray="14 30" fill="none" />
      <circle cx="34" cy="12" r="6.8" stroke="#64748b" strokeWidth="0.8" fill="none" />

      {/* Chrome link / rivet connecting ring to tag */}
      <rect x="32" y="19" width="4" height="6" rx="1.5" fill="#94a3b8" stroke="#475569" strokeWidth="0.6" />

      {/* Ergonomic Pebble / Teardrop Key Fob Tag */}
      <path
        d="M 34 22 
           C 43 22, 57 44, 57 62 
           C 57 78, 47 90, 34 90 
           C 21 90, 11 78, 11 62 
           C 11 44, 25 22, 34 22 Z"
        fill={`url(#keyFobGrad-${safeId})`}
        stroke={isOverdue ? "#64748b" : "rgba(255,255,255,0.7)"}
        strokeWidth="1.4"
        filter={`url(#keyGlow-${safeId})`}
      />

      {/* Fob Keyhole at top */}
      <circle cx="34" cy="30" r="3.2" fill="#ffffff" fillOpacity={isOverdue ? "0.2" : "0.35"} stroke="rgba(0,0,0,0.2)" strokeWidth="0.8" />

      {/* Circular Avatar Framing Bezel */}
      <circle cx="34" cy="62" r="18" fill="rgba(0,0,0,0.15)" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />

      {/* Specular curved gloss highlight */}
      <path
        d="M 27 34 C 33 30, 44 40, 48 52"
        stroke="rgba(255,255,255,0.45)"
        strokeWidth="1.2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
};

const GoogleMasterKeySVG = ({ isHooking = false, className = "w-10 h-10" }) => (
  <svg viewBox="0 0 64 64" className={`${className} ${isHooking ? 'animate-master-key-hook' : ''} filter drop-shadow-[0_4px_10px_rgba(251,188,5,0.4)]`} fill="none">
    <defs>
      <linearGradient id="masterKeyBladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="45%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
      <linearGradient id="googleRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="35%" stopColor="#34A853" />
        <stop offset="70%" stopColor="#FBBC05" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
    </defs>

    {/* Golden Shimmer Aura */}
    <circle cx="44" cy="20" r="15" fill="#f59e0b" fillOpacity="0.2" className="animate-pulse" />

    {/* Key Shaft / Blade pointing diagonally down-left */}
    <path
      d="M 33 26 L 14 45 L 9 45 L 9 41 L 13 37 L 12 34 L 16 30 L 17 33 L 22 28 L 21 25 L 26 20 L 29 23 Z"
      fill="url(#masterKeyBladeGrad)"
      stroke="#b45309"
      strokeWidth="1"
      strokeLinejoin="round"
    />
    {/* Key Milling Groove Line */}
    <line x1="28" y1="25" x2="14" y2="39" stroke="#fef3c7" strokeWidth="1" strokeLinecap="round" />

    {/* Master Key Bow (Round Head) with Google 4-Color Rim */}
    <circle cx="44" cy="20" r="14" fill="#ffffff" stroke="url(#googleRingGrad)" strokeWidth="3" />
    <circle cx="44" cy="20" r="11" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.8" />
    
    {/* Google G Logo in Key Bow */}
    <text x="44" y="25" textAnchor="middle" fill="#0b57d0" fontSize="13" fontWeight="bold" fontFamily="Google Sans, sans-serif">
      G
    </text>

    {/* Hooking Sparks on Impact */}
    {isHooking && (
      <g>
        <circle cx="7" cy="45" r="2" fill="#FBBC05" className="animate-ping" />
        <circle cx="18" cy="51" r="1.5" fill="#34A853" className="animate-ping" style={{ animationDelay: '0.2s' }} />
        <circle cx="56" cy="11" r="2" fill="#4285F4" className="animate-ping" style={{ animationDelay: '0.4s' }} />
      </g>
    )}
  </svg>
);

// ========================================================
// BESPOKE ROOM DOORS TRACKER SVG ASSETS (Matching User Reference Image)
// ========================================================

const RoomDoorSVG = ({
  primaryColor = "#22c55e",
  accentColor = "#16a34a",
  glowColor = "#22c55e",
  roomNumber = "101",
  isOverdue = false,
  isDueSoon = false,
  className = "w-[68px] h-[105px]"
}) => {
  const safeId = primaryColor.replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg viewBox="0 0 72 110" className={className} fill="none">
      <defs>
        <linearGradient id={`doorGrad-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primaryColor} />
          <stop offset="100%" stopColor={accentColor} />
        </linearGradient>
        <filter id={`doorGlow-${safeId}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor={glowColor} floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Door Frame Outer Trim */}
      <rect x="4" y="3" width="64" height="104" rx="4" fill="#334155" stroke="#475569" strokeWidth="1.2" />
      <rect x="7" y="6" width="58" height="101" rx="2" fill="#1e293b" />

      {/* Door Leaf */}
      <rect
        x="8"
        y="7"
        width="56"
        height="99"
        rx="2"
        fill={`url(#doorGrad-${safeId})`}
        stroke={isOverdue ? "#64748b" : isDueSoon ? "#f59e0b" : "rgba(255,255,255,0.7)"}
        strokeWidth="1.2"
        filter={`url(#doorGlow-${safeId})`}
      />

      {/* Top Panel Molding / Recess for Avatar */}
      <rect x="13" y="12" width="46" height="42" rx="3" fill="rgba(0,0,0,0.18)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />
      
      {/* Circular Peephole Bezel */}
      <circle cx="36" cy="33" r="17" fill="rgba(0,0,0,0.2)" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />

      {/* Room Nameplate */}
      <rect x="22" y="58" width="28" height="8" rx="2" fill="#0f172a" stroke="rgba(255,255,255,0.4)" strokeWidth="0.6" />
      <text x="36" y="64" textAnchor="middle" fill="#f8fafc" fontSize="5.5" fontWeight="bold" fontFamily="Google Sans, sans-serif">
        {`ROOM ${roomNumber}`}
      </text>

      {/* Bottom Panel Molding */}
      <rect x="13" y="70" width="46" height="30" rx="3" fill="rgba(0,0,0,0.18)" stroke="rgba(255,255,255,0.3)" strokeWidth="0.8" />

      {/* Metallic Door Handle & Escutcheon Plate */}
      <rect x="10.5" y="62" width="3" height="12" rx="1" fill="#f1f5f9" stroke="#64748b" strokeWidth="0.5" />
      <circle cx="12" cy="65" r="1.8" fill="#cbd5e1" />
      <circle cx="12" cy="70" r="0.8" fill="#334155" />

      {/* Heavy Red Padlock for Overdue */}
      {isOverdue && (
        <g transform="translate(6, 60)">
          <path d="M 4 5 L 4 2 A 3 3 0 0 1 10 2 L 10 5" stroke="#ef4444" strokeWidth="1.5" fill="none" />
          <rect x="2" y="5" width="10" height="9" rx="2" fill="#ef4444" stroke="#b91c1c" strokeWidth="0.8" />
          <circle cx="7" cy="9" r="1" fill="#ffffff" />
          <line x1="7" y1="10" x2="7" y2="12" stroke="#ffffff" strokeWidth="0.8" />
        </g>
      )}

      {/* Amber Padlock for Due Soon */}
      {isDueSoon && (
        <g transform="translate(6, 60)">
          <path d="M 4 5 L 4 2 A 3 3 0 0 1 10 2 L 10 5" stroke="#f59e0b" strokeWidth="1.5" fill="none" />
          <rect x="2" y="5" width="10" height="9" rx="2" fill="#f59e0b" stroke="#b45309" strokeWidth="0.8" />
          <circle cx="7" cy="9" r="1" fill="#ffffff" />
          <line x1="7" y1="10" x2="7" y2="12" stroke="#ffffff" strokeWidth="0.8" />
        </g>
      )}
    </svg>
  );
};

const GoogleDoorbellSVG = ({ isRinging = false, className = "w-8 h-8" }) => (
  <svg viewBox="0 0 56 56" className={`${className} ${isRinging ? 'animate-doorbell-ring' : ''} filter drop-shadow-md`} fill="none">
    <defs>
      <linearGradient id="doorbellGoogleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="35%" stopColor="#34A853" />
        <stop offset="70%" stopColor="#FBBC05" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
      <linearGradient id="doorbellCenterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#fef08a" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#d97706" />
      </linearGradient>
    </defs>

    {/* Radiating Sound Waves on Ring */}
    {isRinging && (
      <g>
        <circle cx="28" cy="28" r="26" stroke="#f59e0b" strokeWidth="1.2" strokeOpacity="0.5" className="animate-ping" />
        <circle cx="28" cy="28" r="23" stroke="#4285F4" strokeWidth="1" strokeOpacity="0.7" className="animate-pulse" />
      </g>
    )}

    {/* Outer Ring with Google 4-Color Gradient */}
    <circle cx="28" cy="28" r="21" fill="#ffffff" stroke="url(#doorbellGoogleGrad)" strokeWidth="2.5" />
    <circle cx="28" cy="28" r="17" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="0.8" />
    
    {/* Center Push Button */}
    <circle cx="28" cy="28" r="13" fill="url(#doorbellCenterGrad)" />

    {/* Center Bell Icon */}
    <text x="28" y="33" textAnchor="middle" fontSize="13">
      🔔
    </text>
  </svg>
);

// ========================================================
// BESPOKE DIWALI LANTERNS TRACKER SVG ASSETS (Matching User Reference Image)
// ========================================================

const DiwaliLanternSVG = ({
  primaryColor = "#10b981",
  secondaryColor = "#059669",
  glowColor = "#10b981",
  isOverdue = false,
  isDueSoon = false,
  className = "w-[68px] h-[105px]"
}) => {
  const safeId = primaryColor.replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg viewBox="0 0 74 116" className={className} fill="none">
      <defs>
        <linearGradient id={`kandilGrad-${safeId}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={primaryColor} />
          <stop offset="100%" stopColor={secondaryColor} />
        </linearGradient>
        <filter id={`kandilGlow-${safeId}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor={glowColor} floodOpacity="0.4" />
        </filter>
      </defs>

      {/* Hanging Golden Thread */}
      <line x1="37" y1="0" x2="37" y2="10" stroke="#f59e0b" strokeWidth="1.2" />
      <circle cx="37" cy="10" r="2" fill="#f59e0b" />

      {/* Top Roof / Triangular Cap */}
      <polygon
        points="37,12 18,24 56,24"
        fill="#fef08a"
        stroke="#d97706"
        strokeWidth="1"
      />
      {/* Decorative Gold Finials on Top Cap */}
      <circle cx="18" cy="24" r="1.5" fill="#f59e0b" />
      <circle cx="56" cy="24" r="1.5" fill="#f59e0b" />

      {/* Main Central Hexagonal / Diamond Body */}
      <polygon
        points="18,24 56,24 64,52 56,76 18,76 10,52"
        fill={`url(#kandilGrad-${safeId})`}
        stroke={isOverdue ? "#64748b" : "rgba(255,255,255,0.7)"}
        strokeWidth="1.2"
        filter={`url(#kandilGlow-${safeId})`}
      />

      {/* Inner Decorative Golden Border */}
      <polygon
        points="22,28 52,28 58,52 52,72 22,72 16,52"
        stroke="rgba(255,255,255,0.4)"
        strokeWidth="0.8"
        strokeDasharray="3 2"
        fill="none"
      />

      {/* Center Circular Frame for Avatar */}
      <circle cx="37" cy="50" r="16.5" fill="rgba(0,0,0,0.2)" stroke="rgba(255,255,255,0.85)" strokeWidth="1.5" />

      {/* Bottom Hanging Base Rim */}
      <rect x="22" y="76" width="30" height="4" rx="1.5" fill="#fef08a" stroke="#d97706" strokeWidth="0.8" />

      {/* Hanging Paper Tassels / Streamers */}
      <g strokeWidth="2.2" strokeLinecap="round">
        <line x1="25" y1="80" x2="23" y2="108" stroke={primaryColor} />
        <line x1="31" y1="80" x2="30" y2="114" stroke={secondaryColor} />
        <line x1="37" y1="80" x2="37" y2="116" stroke="#fef08a" />
        <line x1="43" y1="80" x2="44" y2="114" stroke={secondaryColor} />
        <line x1="49" y1="80" x2="51" y2="108" stroke={primaryColor} />
      </g>

      {/* Tiny Bell / Bead tips on streamers */}
      <circle cx="23" cy="108" r="1.2" fill="#f59e0b" />
      <circle cx="30" cy="114" r="1.2" fill="#f59e0b" />
      <circle cx="37" cy="116" r="1.5" fill="#f59e0b" />
      <circle cx="44" cy="114" r="1.2" fill="#f59e0b" />
      <circle cx="51" cy="108" r="1.2" fill="#f59e0b" />
    </svg>
  );
};

const GoogleDiyaLighterSVG = ({ isLighting = false, className = "w-8 h-8" }) => (
  <svg viewBox="0 0 56 56" className={`${className} ${isLighting ? 'animate-lighter-spark' : ''} filter drop-shadow-md`} fill="none">
    <defs>
      <linearGradient id="flameGrad" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stopColor="#EA4335" />
        <stop offset="40%" stopColor="#FBBC05" />
        <stop offset="85%" stopColor="#fef08a" />
        <stop offset="100%" stopColor="#ffffff" />
      </linearGradient>
      <linearGradient id="googleDiyaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="35%" stopColor="#34A853" />
        <stop offset="70%" stopColor="#FBBC05" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
    </defs>

    {/* Flame Aura when active */}
    <circle cx="28" cy="16" r="14" fill="#f59e0b" fillOpacity="0.25" className="animate-pulse" />

    {/* Dancing Diya Flame */}
    <path
      d="M 28 6 
         C 23 13, 22 18, 24 22 
         C 25 25, 31 25, 32 22 
         C 34 18, 33 13, 28 6 Z"
      fill="url(#flameGrad)"
      className="animate-diya-flame"
    />
    <ellipse cx="28" cy="18" rx="2.5" ry="4" fill="#ffffff" fillOpacity="0.85" />

    {/* Lighter / Diya Body */}
    <rect x="18" y="24" width="20" height="26" rx="4" fill="#ffffff" stroke="url(#googleDiyaGrad)" strokeWidth="2.5" />
    <rect x="20" y="26" width="16" height="22" rx="2" fill="#f8fafc" />

    {/* Google "G" in Lighter Body */}
    <text x="28" y="41" textAnchor="middle" fill="#0b57d0" fontSize="12" fontWeight="bold" fontFamily="Google Sans, sans-serif">
      G
    </text>

    {/* Sparks on Ignite */}
    {isLighting && (
      <g>
        <circle cx="16" cy="10" r="1.8" fill="#FBBC05" className="animate-ping" />
        <circle cx="40" cy="12" r="1.5" fill="#34A853" className="animate-ping" style={{ animationDelay: '0.2s' }} />
        <circle cx="28" cy="2" r="2" fill="#EA4335" className="animate-ping" style={{ animationDelay: '0.4s' }} />
      </g>
    )}
  </svg>
);

// ========================================================
// BESPOKE CHILLED BEER TRACKER SVG ASSETS (Matching User Reference Image)
// ========================================================

const BeerBottleSVG = ({
  glowColor = "#22c55e",
  labelBorder = "#22c55e",
  isOverdue = false,
  isDueSoon = false,
  className = "w-[66px] h-[112px]"
}) => {
  const safeId = glowColor.replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg viewBox="0 0 68 120" className={className} fill="none">
      <defs>
        <linearGradient id={`beerGlassGrad-${safeId}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#78350f" />
          <stop offset="35%" stopColor="#d97706" />
          <stop offset="65%" stopColor="#f59e0b" />
          <stop offset="85%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <linearGradient id={`bottleNeckFoil-${safeId}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#b45309" />
          <stop offset="50%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <filter id={`beerGlow-${safeId}`} x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor={glowColor} floodOpacity="0.38" />
        </filter>
      </defs>

      {/* Crown Bottle Cap */}
      <rect x="29" y="4" width="10" height="4" rx="1" fill="#fef08a" stroke="#d97706" strokeWidth="0.8" />
      <line x1="30" y1="8" x2="38" y2="8" stroke="#b45309" strokeWidth="1" strokeDasharray="1.5 1.5" />

      {/* Bottle Silhouette (Neck, Shoulder, Body, Base) */}
      <path
        d="M 30 8 
           L 38 8 
           L 38 28 
           C 38 38, 54 46, 54 58 
           L 54 112 
           C 54 116, 14 116, 14 112 
           L 14 58 
           C 14 46, 30 38, 30 28 Z"
        fill={isOverdue ? "#334155" : isDueSoon ? "#78350f" : `url(#beerGlassGrad-${safeId})`}
        stroke={isOverdue ? "#64748b" : "rgba(255,255,255,0.7)"}
        strokeWidth="1.2"
        filter={`url(#beerGlow-${safeId})`}
      />

      {/* Gold Foil Neck Wrap */}
      {!isOverdue && (
        <path d="M 30 14 L 38 14 L 38 24 L 30 24 Z" fill={`url(#bottleNeckFoil-${safeId})`} />
      )}

      {/* Glass Specular Reflection Highlight */}
      <path
        d="M 18 60 L 18 108"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Effervescent Rising Bubbles */}
      {!isOverdue && (
        <g fill="#ffffff" fillOpacity="0.6">
          <circle cx="24" cy="98" r="1" />
          <circle cx="44" cy="88" r="1.2" />
          <circle cx="32" cy="74" r="0.9" />
          <circle cx="22" cy="78" r="1.1" />
          <circle cx="46" cy="102" r="0.8" />
        </g>
      )}

      {/* Center Label Bezel for Avatar */}
      <circle
        cx="34"
        cy="80"
        r="17"
        fill="rgba(0,0,0,0.22)"
        stroke={labelBorder}
        strokeWidth="1.8"
      />
      <circle
        cx="34"
        cy="80"
        r="19"
        fill="none"
        stroke="rgba(255,255,255,0.6)"
        strokeWidth="0.8"
        strokeDasharray="3 2"
      />

      {/* Condensation Ice Crystals / Frost Drops */}
      {!isOverdue && (
        <g fill="#ffffff" fillOpacity="0.8">
          <circle cx="50" cy="70" r="0.9" />
          <circle cx="49" cy="85" r="1.1" />
          <circle cx="51" cy="98" r="0.8" />
          <circle cx="17" cy="82" r="1" />
        </g>
      )}
    </svg>
  );
};

const GoogleBottleOpenerSVG = ({ isPopping = false, className = "w-8 h-8" }) => (
  <svg viewBox="0 0 56 56" className={`${className} ${isPopping ? 'animate-bottle-pop' : ''} filter drop-shadow-md`} fill="none">
    <defs>
      <linearGradient id="openerGoogleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#4285F4" />
        <stop offset="35%" stopColor="#34A853" />
        <stop offset="70%" stopColor="#FBBC05" />
        <stop offset="100%" stopColor="#EA4335" />
      </linearGradient>
      <linearGradient id="chromeSteelGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="40%" stopColor="#cbd5e1" />
        <stop offset="80%" stopColor="#94a3b8" />
        <stop offset="100%" stopColor="#64748b" />
      </linearGradient>
    </defs>

    {/* Sparkling Fizz Bubbles on Pop */}
    {isPopping && (
      <g>
        <circle cx="28" cy="8" r="2" fill="#FBBC05" className="animate-ping" />
        <circle cx="16" cy="14" r="1.5" fill="#34A853" className="animate-ping" style={{ animationDelay: '0.2s' }} />
        <circle cx="40" cy="12" r="1.8" fill="#4285F4" className="animate-ping" style={{ animationDelay: '0.4s' }} />
        <circle cx="24" cy="4" r="1.2" fill="#EA4335" className="animate-pulse" />
      </g>
    )}

    {/* Opener Head (Ring / Tooth for popping caps) */}
    <circle cx="28" cy="18" r="14" fill="#ffffff" stroke="url(#chromeSteelGrad)" strokeWidth="3" />
    <rect x="23" y="14" width="10" height="8" rx="2" fill="#e2e8f0" stroke="#64748b" strokeWidth="0.8" />

    {/* Opener Handle with Google 4-Color Gradient */}
    <path
      d="M 23 28 L 33 28 L 31 52 C 31 54, 25 54, 25 52 Z"
      fill="url(#openerGoogleGrad)"
      stroke="rgba(0,0,0,0.15)"
      strokeWidth="1"
    />

    {/* Google G Logo on Handle */}
    <circle cx="28" cy="40" r="4.5" fill="#ffffff" />
    <text x="28" y="43" textAnchor="middle" fill="#0b57d0" fontSize="7" fontWeight="bold" fontFamily="Google Sans, sans-serif">
      G
    </text>
  </svg>
);

export const PGRentOrbitTracker = ({ 
  onBack, 
  onToggleHistoryView, 
  onOpenTransactionDetail,
  onPaymentComplete
}) => {
  const [tenants, setTenants] = useState(initialTenants);
  const [selectedTenant, setSelectedTenant] = useState(null);
  const [showBulkReminderModal, setShowBulkReminderModal] = useState(false);
  const [reminderSentMap, setReminderSentMap] = useState({});
  const [showSuccessToast, setShowSuccessToast] = useState(null);
  
  // 14-Step Visual Presentation Spectrum: Minimal Utility -> Physical Objects -> Rich / Expressive / Cosmic
  const VISUAL_SPECTRUM = [
    'switches',   // 0: Minimalist hardware switchboard (Pure minimal utility)
    'windows',    // 1: Architectural building window grid
    'doors',      // 2: Clean room doors with locks
    'keys',       // 3: Key rack with hanging fobs
    'tickets',    // 4: Retro cinema tickets & stubs
    'clothes',    // 5: Drying laundry on clothesline
    'spices',     // 6: Glass spice jars on pantry shelf
    'cigarettes', // 7: Porcelain tray & lighter
    'beer',       // 8: Chilled beer bottles in ice bucket
    'chai',       // 9: Steaming cutting chai glasses
    'kites',      // 10: Soaring kites with manja thread
    'flowers',    // 11: Blooming organic flower garden
    'lanterns',   // 12: Festive Diwali Akash Kandils & diya
    'orbit'       // 13: Celestial rotating planetarium (Highest visual presentation)
  ];

  // 10-Level Visual Spectrum: 1 = Minimalist Hardware Switchboard -> 10 = Celestial Cosmic Orbit
  const VISUAL_SPECTRUM_10 = [
    'switches',   // 1: Minimalist hardware switchboard (Visual 1)
    'windows',    // 2: Architectural building window grid (Visual 2)
    'doors',      // 3: Clean room doors with locks (Visual 3)
    'keys',       // 4: Key rack with hanging fobs (Visual 4)
    'tickets',    // 5: Retro cinema tickets & stubs (Visual 5)
    'clothes',    // 6: Drying laundry on clothesline (Visual 6)
    'spices',     // 7: Glass spice jars on pantry shelf (Visual 7)
    'beer',       // 8: Chilled beer bottles in ice bucket (Visual 8)
    'lanterns',   // 9: Festive Diwali Akash Kandils & diya (Visual 9)
    'orbit'       // 10: Celestial rotating planetarium (Visual 10)
  ];

  // Visual Level Slider State (Scale 1.0 to 10.0, step 0.1)
  const [visualLevel, setVisualLevel] = useState(1.0);

  // 10 Metaphor Spectrum Definitions
  const METAPHORS = [
    { id: 'switches', name: 'Switches', icon: '⚡' },
    { id: 'windows', name: 'Windows', icon: '🪟' },
    { id: 'doors', name: 'Doors', icon: '🚪' },
    { id: 'keys', name: 'Keys', icon: '🔑' },
    { id: 'tickets', name: 'Movie Tickets', icon: '🎟️' },
    { id: 'clothes', name: 'Clothes', icon: '👕' },
    { id: 'spices', name: 'Spices', icon: '🧂' },
    { id: 'beer', name: 'Beer', icon: '🍺' },
    { id: 'lanterns', name: 'Lanterns', icon: '🏮' },
    { id: 'orbit', name: 'Orbit', icon: '🪐' }
  ];

  // Universal Generative UI Engine across 1.0 to 10.0 scale:
  const clampedVal = Math.min(10.0, Math.max(1.0, visualLevel));
  const isPureOrbit = clampedVal >= 9.95;
  const baseLevel = Math.min(9, Math.floor(clampedVal));
  const nextLevel = baseLevel + 1;
  const step = Math.min(10, Math.max(0, Math.round((clampedVal - baseLevel) * 10)));
  const baseMeta = METAPHORS[baseLevel - 1];
  const nextMeta = METAPHORS[nextLevel - 1];
  const baseCount = 10 - step;
  const nextCount = step;
  const basePercent = baseCount * 10;
  const nextPercent = nextCount * 10;

  // Discrete slot metaphor assignment for the 10 distinct UI elements:
  const getSlotMetaphor = (slotThreshold) => {
    return step >= slotThreshold ? nextMeta.id : baseMeta.id;
  };

  const tanviMetaphor = getSlotMetaphor(1);
  const kabirMetaphor = getSlotMetaphor(2);
  const poojaMetaphor = getSlotMetaphor(3);
  const meeraMetaphor = getSlotMetaphor(4);
  const nudgeMetaphor = getSlotMetaphor(5);
  const aaravMetaphor = getSlotMetaphor(6);
  const rohanMetaphor = getSlotMetaphor(7);
  const frameMetaphor = getSlotMetaphor(8);
  const headerMetaphor = getSlotMetaphor(9);
  const dividerMetaphor = getSlotMetaphor(10);

  // Helper to determine the active metaphor for any tenant in the Generative UI
  const getTenantMetaphor = (t) => {
    if (!t) return baseMeta.id;
    if (isPureOrbit) return 'orbit';
    if (t.name === 'Tanvi' || t.id === 't-6') return tanviMetaphor;
    if (t.name === 'Kabir' || t.id === 't-5') return kabirMetaphor;
    if (t.name === 'Pooja' || t.id === 't-4') return poojaMetaphor;
    if (t.name === 'Meera' || t.id === 't-3') return meeraMetaphor;
    if (t.name === 'Aarav' || t.id === 't-2') return aaravMetaphor;
    if (t.name === 'Rohan' || t.id === 't-1') return rohanMetaphor;
    return baseMeta.id;
  };

  const isGenerativeStep1to2 = clampedVal >= 1.0 && clampedVal < 2.0;

  const getMarkAsPaidActionText = (m) => {
    switch (m) {
      case 'switches': return 'Mark as Paid (Toggle Switch ON ⚡)';
      case 'windows': return 'Mark as Paid (Turn On Room Lights & Settle 🪟)';
      case 'doors': return 'Mark as Paid (Unlock Room Door & Welcome 🚪)';
      case 'keys': return 'Mark as Paid (Hang Key on the Rack 🔑)';
      case 'tickets': return 'Mark as Paid (Stamp Movie Ticket 🎟️)';
      case 'clothes': return 'Mark as Paid (Dry Clothes & Pin to Line 👕)';
      case 'spices': return 'Mark as Paid (Fill Jar with Spices & Place on Shelf 🧂)';
      case 'beer': return 'Mark as Paid (Chill Beer Bottle & Pop 🍺)';
      case 'lanterns': return 'Mark as Paid (Light Diwali Lantern 🏮)';
      case 'orbit': return 'Mark as Paid (Move to Paid Terminal 🪐)';
      default: return 'Mark as Paid (Move to Paid Terminal 🪐)';
    }
  };

  const getSettledStatusText = (m) => {
    switch (m) {
      case 'switches': return 'Rent verified and settled. Switch is toggled ON ⚡';
      case 'windows': return 'Rent verified and settled. Room window is brightly lit 🪟';
      case 'doors': return 'Rent verified and settled. Room door is unlocked and open 🚪';
      case 'keys': return 'Rent verified and settled. Key is safely hooked on the rack 🔑';
      case 'tickets': return 'Rent verified and settled. Movie ticket is punched & validated 🎟️';
      case 'clothes': return 'Rent verified and settled. Clothes are fresh and dry on the line 👕';
      case 'spices': return 'Rent verified and settled. Spice jar is filled on the shelf 🧂';
      case 'beer': return 'Rent verified and settled. Beer bottle is chilled on ice 🍺';
      case 'lanterns': return 'Rent verified and settled. Diwali lantern is brightly illuminated 🏮';
      case 'orbit': return 'Rent verified and settled in Paid Terminal 🪐';
      default: return 'Rent verified and settled in Paid Terminal 🪐';
    }
  };

  const getMarkAsPaidToastText = (m) => {
    switch (m) {
      case 'switches': return 'Switch toggled ON! 🔌⚡';
      case 'windows': return 'Window lights turned ON! 🪟💡';
      case 'doors': return 'Room door unlocked & welcomed! 🚪✨';
      case 'keys': return 'Key safely hooked on the rack! 🔑';
      case 'tickets': return 'Movie ticket stamped! 🎟️🎬';
      case 'clothes': return 'Clothes dry on line! 👕✨';
      case 'spices': return 'Spice jar filled & settled! 🧂✨';
      case 'beer': return 'Chilled beer popped & celebrated! 🍺✨';
      case 'lanterns': return 'Diwali lantern illuminated with joy! 🏮✨';
      case 'orbit': return 'Moved to Paid Terminal! 🪐✨';
      default: return 'Moved to Paid Terminal! 🪐✨';
    }
  };

  // Visual mode resolver across 1-10 scale
  const getVisualModeForLevel = (lvl) => {
    if (lvl >= 1.0 && lvl <= 2.0) return 'generative_1_2';
    const rounded = Math.round(lvl);
    if (rounded <= 1) return 'switches';
    if (rounded === 2) return 'windows';
    if (rounded === 3) return 'doors';
    if (rounded === 4) return 'keys';
    if (rounded === 5) return 'tickets';
    if (rounded === 6) return 'clothes';
    if (rounded === 7) return 'spices';
    if (rounded === 8) return 'beer';
    if (rounded === 9) return 'lanterns';
    return 'orbit';
  };

  const visualMode = getVisualModeForLevel(visualLevel);
  const setVisualMode = (mode) => {
    const map = {
      'switches': 1.0,
      'windows': 2.0,
      'doors': 3.0,
      'keys': 4.0,
      'tickets': 5.0,
      'clothes': 6.0,
      'spices': 7.0,
      'cigarettes': 7.5,
      'beer': 8.0,
      'chai': 8.5,
      'kites': 9.0,
      'flowers': 9.0,
      'lanterns': 9.0,
      'orbit': 10.0
    };
    if (map[mode] !== undefined) setVisualLevel(map[mode]);
  };

  const [bottlePopped, setBottlePopped] = useState(false);
  const [lanternLit, setLanternLit] = useState(false);
  const [doorbellRung, setDoorbellRung] = useState(false);
  const [keyHooked, setKeyHooked] = useState(false);
  const [ticketPunched, setTicketPunched] = useState(false);
  const [waterSpritzed, setWaterSpritzed] = useState(false);
  const [kettlePoured, setKettlePoured] = useState(false);
  const [spoolPulled, setSpoolPulled] = useState(false);
  const [switchToggled, setSwitchToggled] = useState(false);
  const [windowKnocked, setWindowKnocked] = useState(false);
  const [spoonSwiped, setSpoonSwiped] = useState(false);
  const [clothesPegSwiped, setClothesPegSwiped] = useState(false);
  const [isLighterActive, setIsLighterActive] = useState(false);

  // Computed exact figures dynamically from tenants list
  const paidTenants = tenants.filter(t => t.status === 'paid');
  const dueSoonTenants = tenants.filter(t => t.status === 'due_soon');
  const overdueTenants = tenants.filter(t => t.status === 'overdue');
  const pendingTenants = [...dueSoonTenants, ...overdueTenants];

  const totalCollected = paidTenants.reduce((acc, t) => acc + t.amount, 0);
  const totalExpected = tenants.reduce((acc, t) => acc + t.amount, 0);
  const totalPending = totalExpected - totalCollected;
  const progressPercent = totalExpected > 0 ? Math.min(100, Math.round((totalCollected / totalExpected) * 100)) : 0;

  const formatK = (amt) => {
    if (!amt) return `₹0`;
    if (amt % 1000 === 0) return `₹${amt / 1000}k`;
    return `₹${(amt / 1000).toFixed(1)}k`;
  };

  // Interactive Bottle Pop action for The Chilled Beer mode
  const handleBottlePop = () => {
    setBottlePopped(true);

    try {
      confetti({
        particleCount: 65,
        spread: 75,
        origin: { x: 0.82, y: 0.65 },
        colors: ['#f59e0b', '#d97706', '#fef08a', '#4285F4', '#34A853', '#EA4335']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Bottle popped! Chilled rent reminder sent to pending roommates 🍺🍾✨`);
    setTimeout(() => {
      setShowSuccessToast(null);
      setBottlePopped(false);
    }, 3500);
  };

  // Interactive Lantern Light action for The Diwali Lanterns mode
  const handleLanternLight = () => {
    setLanternLit(true);

    try {
      confetti({
        particleCount: 65,
        spread: 75,
        origin: { x: 0.82, y: 0.65 },
        colors: ['#f59e0b', '#ea580c', '#fef08a', '#4285F4', '#34A853', '#EA4335']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Diwali lantern lit! Festive rent reminder sent to pending rooms 🏮✨`);
    setTimeout(() => {
      setShowSuccessToast(null);
      setLanternLit(false);
    }, 3500);
  };

  // Interactive Doorbell Ring action for The Room Doors mode
  const handleDoorbellRing = () => {
    setDoorbellRung(true);

    try {
      confetti({
        particleCount: 65,
        spread: 75,
        origin: { x: 0.82, y: 0.65 },
        colors: ['#4285F4', '#34A853', '#FBBC05', '#EA4335', '#f59e0b', '#22c55e']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Doorbell rung! Knock & reminder sent to pending rooms 🚪🔔✨`);
    setTimeout(() => {
      setShowSuccessToast(null);
      setDoorbellRung(false);
    }, 3500);
  };

  // Interactive Key Hook action for The Key Holder mode
  const handleKeyHook = () => {
    setKeyHooked(true);

    try {
      confetti({
        particleCount: 65,
        spread: 75,
        origin: { x: 0.8, y: 0.65 },
        colors: ['#4285F4', '#34A853', '#FBBC05', '#EA4335', '#f59e0b', '#06b6d4']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Master key hooked! Rent reminder sent to pending tenants 🔑✨`);
    setTimeout(() => {
      setShowSuccessToast(null);
      setKeyHooked(false);
    }, 3500);
  };

  // Interactive Ticket Punch action for Cinema mode
  const handleTicketPunch = () => {
    setTicketPunched(true);

    try {
      confetti({
        particleCount: 65,
        spread: 75,
        origin: { x: 0.82, y: 0.65 },
        colors: ['#4285F4', '#34A853', '#FBBC05', '#EA4335', '#ec4899', '#22c55e']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Ticket punched! Cinema rent reminder sent to pending tenants 🎟️✨`);
    setTimeout(() => {
      setShowSuccessToast(null);
      setTicketPunched(false);
    }, 3500);
  };

  // Interactive Water Spritz action for Blooming Flowers mode
  const handleWaterSpritz = () => {
    setWaterSpritzed(true);

    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { x: 0.8, y: 0.65 },
        colors: ['#34A853', '#f59e0b', '#ef4444', '#ec4899', '#38bdf8', '#fef08a']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Garden watered! Flower bloom nudge sent to pending rooms 🌸✨`);
    setTimeout(() => {
      setShowSuccessToast(null);
      setWaterSpritzed(false);
    }, 3500);
  };

  // Interactive Kettle Pour action for Cutting Chai mode
  const handleKettlePour = () => {
    setKettlePoured(true);

    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { x: 0.75, y: 0.65 },
        colors: ['#d97706', '#b45309', '#f59e0b', '#4285F4', '#34A853', '#EA4335']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Cutting chai poured! Rent reminder hot & fresh to pending rooms ☕✨`);
    setTimeout(() => {
      setShowSuccessToast(null);
      setKettlePoured(false);
    }, 3500);
  };

  // Interactive Spool Pull action for Kites mode
  const handleSpoolPull = () => {
    setSpoolPulled(true);

    try {
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { x: 0.8, y: 0.65 },
        colors: ['#4285F4', '#34A853', '#FBBC05', '#EA4335', '#06b6d4', '#d946ef']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Kite spool spun! Rent reminder tug sent to pending rooms 🪁✨`);
    setTimeout(() => {
      setShowSuccessToast(null);
      setSpoolPulled(false);
    }, 3500);
  };

  // Interactive Switch Toggle action for Switchboard mode
  const handleSwitchToggle = () => {
    setSwitchToggled(true);

    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { x: 0.65, y: 0.58 },
        colors: ['#4285F4', '#34A853', '#FBBC05', '#EA4335', '#22c55e']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Master switch toggled! Rent power nudge dispatched ⚡🔌`);
    setTimeout(() => {
      setShowSuccessToast(null);
      setSwitchToggled(false);
    }, 3500);
  };

  // Interactive Window Knock action for Windows mode
  const handleWindowKnock = () => {
    setWindowKnocked(true);

    try {
      confetti({
        particleCount: 55,
        spread: 65,
        origin: { x: 0.5, y: 0.55 },
        colors: ['#4285F4', '#FBBC05', '#34A853', '#EA4335', '#fef08a']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Knocked on windows! Rent nudge sent to pending rooms 🪟✨`);
    setTimeout(() => {
      setShowSuccessToast(null);
      setWindowKnocked(false);
    }, 3500);
  };

  // Interactive Masala Spoon action for Spice Shelf mode
  const handleSpoonSwipe = () => {
    setSpoonSwiped(true);

    try {
      confetti({
        particleCount: 50,
        spread: 65,
        origin: { x: 0.82, y: 0.58 },
        colors: ['#ea4335', '#fbbc05', '#34a853', '#d97706', '#fbbf24']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Masala spoon stirred! Rent nudge sent to pending students 🥄✨`);
    setTimeout(() => setShowSuccessToast(null), 3500);
  };

  // Interactive Peg swipe action for Clothesline mode
  const handlePegSwipe = () => {
    setClothesPegSwiped(true);

    try {
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { x: 0.82, y: 0.52 },
        colors: ['#00f5d4', '#38bdf8', '#818cf8', '#4ade80', '#f43f5e']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Clothes peg snapped! Rent nudge sent to pending students 💧👕`);
    setTimeout(() => {
      setShowSuccessToast(null);
    }, 3500);
  };

  // Handle individual reminder / nudge
  const handleSendReminder = (tenant) => {
    setReminderSentMap(prev => ({ ...prev, [tenant.id]: true }));
    const message = `Hi ${tenant.name}, gentle reminder from ${pgInfo.pgName}. Your rent of ₹${tenant.amount.toLocaleString('en-IN')} for ${pgInfo.month} is ${tenant.status === 'overdue' ? `overdue by ${tenant.overdueDays} days` : 'due soon'}. Please pay via Google Pay: upi://pay?pa=aryanausekar@okhdfcbank&am=${tenant.amount}`;
    
    if (navigator.share) {
      navigator.share({
        title: `PG Rent Reminder - ${tenant.name}`,
        text: message
      }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(message);
    }
    
    setShowSuccessToast(`Nudge sent to ${tenant.name}! 🚀`);
    setTimeout(() => setShowSuccessToast(null), 3000);
  };

  // Handle Mark as Paid (instant transition to Paid Tray)
  const handleMarkAsPaid = (tenantId) => {
    setTenants(prev => prev.map(t => {
      if (t.id === tenantId) {
        return {
          ...t,
          status: 'paid',
          paymentDate: `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`,
          orbitRadius: 105
        };
      }
      return t;
    }));

    // Update global pgInfo & mockData state so figures stay persistent
    const tenantObj = tenants.find(t => t.id === tenantId);
    if (tenantObj && tenantObj.status !== 'paid') {
      pgInfo.totalReceivedRent = Math.min(pgInfo.totalExpectedRent, pgInfo.totalReceivedRent + (tenantObj.amount || 15000));
      pgInfo.totalPendingRent = Math.max(0, pgInfo.totalExpectedRent - pgInfo.totalReceivedRent);
      const mockT = initialTenants.find(t => t.id === tenantId);
      if (mockT) {
        mockT.status = 'paid';
        mockT.paymentDate = `Today, ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
      }

      // Add corresponding credit transaction to ledger
      if (onPaymentComplete) {
        onPaymentComplete({
          id: `txn-rent-${Date.now()}`,
          recipientName: `${tenantObj.fullName} (${tenantObj.room})`,
          recipientHandle: tenantObj.upiId,
          category: "PG Rent",
          amount: tenantObj.amount || 15000,
          type: "credit",
          status: "completed",
          date: "Today",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          timestamp: new Date().toISOString(),
          monthGroup: "November 2026",
          yearGroup: "2026",
          upiRefId: `430${Math.floor(100000000 + Math.random() * 900000000)}`,
          googleTxnId: `CICAgK${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
          paymentMethod: "Credited to HDFC Bank •••• 4092",
          note: `November Rent ${tenantObj.room} 🏠`,
          avatarBgHex: "#004ea8",
          initials: tenantObj.name.charAt(0),
          avatar: tenantObj.avatar,
          isMerchant: false,
          isPgRent: true,
          tenantId: tenantObj.id
        });
      }
    }

    try {
      confetti({
        particleCount: 55,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#34A853', '#4285F4', '#FBBC05', '#EA4335']
      });
    } catch (e) {}

    const moved = tenants.find(t => t.id === tenantId);
    setSelectedTenant(null);
    const tenantMeta = getTenantMetaphor(moved);
    const toastAction = getMarkAsPaidToastText(tenantMeta);
    setShowSuccessToast(`${moved ? moved.name : 'Tenant'} marked paid! ${toastAction}`);
    setTimeout(() => setShowSuccessToast(null), 3500);
  };

  // Interactive Lighter action: Swipe / tap to light flame & nudge pending students
  const handleLighterSwipe = () => {
    setIsLighterActive(true);
    
    try {
      confetti({
        particleCount: 35,
        spread: 50,
        origin: { x: 0.82, y: 0.58 },
        colors: ['#f97316', '#eab308', '#ef4444']
      });
    } catch (e) {}

    // Mark pending tenants as reminded
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);

    setShowSuccessToast(`Lighter ignited! Rent nudge sent to pending students 🔥`);
    setTimeout(() => {
      setIsLighterActive(false);
      setShowSuccessToast(null);
    }, 3200);
  };

  // Bulk remind all pending tenants
  const handleBulkRemindAll = () => {
    const updated = { ...reminderSentMap };
    pendingTenants.forEach(t => {
      updated[t.id] = true;
    });
    setReminderSentMap(updated);
    setShowBulkReminderModal(false);
    setShowSuccessToast(`Rent reminders dispatched to all ${pendingTenants.length} pending tenants! 🔔`);
    setTimeout(() => setShowSuccessToast(null), 3500);
  };

  // Specific tenants matching the representations
  const rohan = tenants.find(t => t.name === 'Rohan') || tenants[0];
  const aarav = tenants.find(t => t.name === 'Aarav') || tenants[1];
  const meera = tenants.find(t => t.name === 'Meera') || tenants[2];
  const pooja = tenants.find(t => t.name === 'Pooja') || tenants[3];
  const kabir = tenants.find(t => t.name === 'Kabir') || tenants[4];
  const tanvi = tenants.find(t => t.name === 'Tanvi') || tenants[5];


  // ========================================================
  // UNIVERSAL GENERATIVE UI RENDER HELPERS (ALL 10 METAPHORS)
  // ========================================================
  const PAID_CONFIGS = [
    { door: '101', doorColor: '#22c55e', doorAccent: '#16a34a', keyGlow: '#22c55e', keyAccent: '#16a34a', ticketGlow: '#22c55e', spice: 'chili', beerGlow: '#22c55e', lanternGlow: '#10b981', lanternSec: '#059669', switchGlow: '#eab308', switchAcc: '#ca8a04', shirt: 'polo' },
    { door: '102', doorColor: '#f59e0b', doorAccent: '#d97706', keyGlow: '#06b6d4', keyAccent: '#0891b2', ticketGlow: '#3b82f6', spice: 'turmeric', beerGlow: '#06b6d4', lanternGlow: '#0284c7', lanternSec: '#2563eb', switchGlow: '#22c55e', switchAcc: '#16a34a', shirt: 'crew' },
    { door: '201', doorColor: '#06b6d4', doorAccent: '#0891b2', keyGlow: '#3b82f6', keyAccent: '#1d4ed8', ticketGlow: '#f59e0b', spice: 'coriander', beerGlow: '#3b82f6', lanternGlow: '#f59e0b', lanternSec: '#ea580c', switchGlow: '#10b981', switchAcc: '#059669', shirt: 'kurta' },
    { door: '202', doorColor: '#3b82f6', doorAccent: '#1d4ed8', keyGlow: '#8b5cf6', keyAccent: '#6d28d9', ticketGlow: '#ec4899', spice: 'cumin', beerGlow: '#8b5cf6', lanternGlow: '#ec4899', lanternSec: '#8b5cf6', switchGlow: '#f59e0b', switchAcc: '#d97706', shirt: 'scoop' },
    { door: '205', doorColor: '#ea4335', doorAccent: '#c5221f', keyGlow: '#ea4335', keyAccent: '#c5221f', ticketGlow: '#ea4335', spice: 'chili', beerGlow: '#ea4335', lanternGlow: '#ea4335', lanternSec: '#b91c1c', switchGlow: '#ef4444', switchAcc: '#dc2626', shirt: 'polo' },
    { door: '304', doorColor: '#e11d48', doorAccent: '#be123c', keyGlow: '#e11d48', keyAccent: '#be123c', ticketGlow: '#e11d48', spice: 'turmeric', beerGlow: '#e11d48', lanternGlow: '#e11d48', lanternSec: '#9f1239', switchGlow: '#f43f5e', switchAcc: '#e11d48', shirt: 'crew' },
  ];

  const renderPaidTenant = (metaphor, tenant, index) => {
    const roomMatch = PAID_CONFIGS.find(c => tenant.room && tenant.room.includes(c.door));
    const cfg = roomMatch || PAID_CONFIGS[index % PAID_CONFIGS.length];
    return (
      <div 
        onClick={() => setSelectedTenant(tenant)}
        className={`flex flex-col items-center cursor-pointer group hover:scale-105 active:scale-95 transition-transform ${
          paidTenants.length === 5 ? 'scale-[0.92] origin-top' : paidTenants.length >= 6 ? 'scale-[0.80] origin-top' : ''
        }`}
      >
        <div className="relative flex items-center justify-center h-[90px] w-full">
          {metaphor === 'switches' && (
            <div className="relative animate-switch-glow">
              <ModularSwitchOnSVG glowColor={cfg.switchGlow} accentColor={cfg.switchAcc} className="w-[66px] h-[90px]" />
              <div className="absolute top-1.5 left-1/2 -translate-x-1/2">
                <div className="relative">
                  <img src={tenant.avatar} alt={tenant.name} className="w-7 h-7 rounded-full object-cover ring-2 ring-white shadow-xs" />
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#34A853] rounded-full flex items-center justify-center text-[8px] text-white font-bold ring-1 ring-white">✓</span>
                </div>
              </div>
            </div>
          )}

          {metaphor === 'windows' && (
            <div className="relative animate-window-glow flex items-center justify-center">
              <LitApartmentWindowSVG className="w-[68px] h-[70px]" />
              <div className="absolute inset-0 flex items-center justify-center pt-1.5">
                <div className="relative">
                  <img src={tenant.avatar} alt={tenant.name} className="w-6 h-6 rounded-full object-cover ring-2 ring-white shadow-md" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#34A853] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white">✓</span>
                </div>
              </div>
              <div className="absolute -top-1 -right-1 text-[9px] text-emerald-500 animate-pulse pointer-events-none">✦</div>
            </div>
          )}

          {metaphor === 'doors' && (
            <div className="relative animate-door-aura">
              <RoomDoorSVG primaryColor={cfg.doorColor} accentColor={cfg.doorAccent} glowColor={cfg.doorColor} doorNumber={cfg.door} className="w-16 h-22" />
              <div className="absolute top-2 left-1/2 -translate-x-1/2">
                <div className="relative">
                  <img src={tenant.avatar} alt={tenant.name} className="w-7 h-7 rounded-full object-cover ring-2 ring-white shadow-xs" />
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#34A853] rounded-full flex items-center justify-center text-[8px] text-white font-bold ring-1 ring-white">✓</span>
                </div>
              </div>
            </div>
          )}

          {metaphor === 'keys' && (
            <div className="relative animate-fob-swing">
              <KeyFobSVG primaryColor={cfg.keyGlow} accentColor={cfg.keyAccent} glowColor={cfg.keyGlow} roomNumber={cfg.door} className="w-16 h-22" />
              <div className="absolute top-4 left-1/2 -translate-x-1/2">
                <div className="relative">
                  <img src={tenant.avatar} alt={tenant.name} className="w-7 h-7 rounded-full object-cover ring-2 ring-white shadow-xs" />
                  <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#34A853] rounded-full flex items-center justify-center text-[8px] text-white font-bold ring-1 ring-white">✓</span>
                </div>
              </div>
            </div>
          )}

          {metaphor === 'tickets' && (
            <div className="relative animate-ticket-aura flex items-center justify-center w-full">
              <RetroCinemaTicketSVG 
                primaryColor={cfg.ticketGlow} 
                accentColor={cfg.ticketGlow} 
                glowColor={cfg.ticketGlow} 
                ticketNumber={`A${index+1}`} 
                className="w-[74px] h-[44px]" 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <img src={tenant.avatar} alt={tenant.name} className="w-6 h-6 rounded-full object-cover ring-1.5 ring-white shadow-xs" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#34A853] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white">✓</span>
                </div>
              </div>
            </div>
          )}

          {metaphor === 'clothes' && (
            <div className="relative flex flex-col items-center">
              <div className="absolute -top-2 z-20">
                <ClothespinPegSVG color={cfg.doorColor} isGlowing={true} className="w-3.5 h-6" />
              </div>
              <div className="relative mt-2">
                {cfg.shirt === 'polo' && <PoloShirtSVG color="#60a5fa" accentColor="#2563eb" />}
                {cfg.shirt === 'crew' && <CrewneckShirtSVG color="#4ade80" accentColor="#16a34a" />}
                {cfg.shirt === 'kurta' && <KurtaTopSVG color="#facc15" accentColor="#d97706" />}
                {cfg.shirt === 'scoop' && <ScoopTopSVG color="#f472b6" accentColor="#db2777" />}
                <div className="absolute top-3 left-1/2 -translate-x-1/2">
                  <div className="relative">
                    <img src={tenant.avatar} alt={tenant.name} className="w-6 h-6 rounded-full object-cover ring-2 ring-white shadow-xs" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#34A853] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white">✓</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {metaphor === 'spices' && (
            <div className="relative animate-jar-aura">
              <GlassSpiceJarSVG type={cfg.spice} glowColor={cfg.doorColor} className="w-15 h-20" />
              <div className="absolute inset-0 flex items-center justify-center pt-3">
                <div className="relative">
                  <img src={tenant.avatar} alt={tenant.name} className="w-6 h-6 rounded-full object-cover ring-2 ring-white shadow-xs" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#34A853] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white">✓</span>
                </div>
              </div>
            </div>
          )}

          {metaphor === 'beer' && (
            <div className="relative animate-beer-glow">
              <BeerBottleSVG glowColor={cfg.beerGlow} labelBorder={cfg.beerGlow} className="w-[66px] h-[98px]" />
              <div className="absolute inset-0 flex items-center justify-center translate-y-4">
                <div className="relative">
                  <img src={tenant.avatar} alt={tenant.name} className="w-6 h-6 rounded-full object-cover ring-2 ring-white shadow-xs" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#137333] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white">✓</span>
                </div>
              </div>
            </div>
          )}

          {metaphor === 'lanterns' && (
            <div className="relative animate-lantern-sway">
              <DiwaliLanternSVG primaryColor={cfg.lanternGlow} secondaryColor={cfg.lanternSec} glowColor={cfg.lanternGlow} className="w-16 h-22" />
              <div className="absolute top-3 left-1/2 -translate-x-1/2">
                <div className="relative">
                  <img src={tenant.avatar} alt={tenant.name} className="w-6 h-6 rounded-full object-cover ring-2 ring-white shadow-xs" />
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#34A853] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white">✓</span>
                </div>
              </div>
            </div>
          )}

          {metaphor === 'orbit' && (
            <div className="relative flex items-center justify-center">
              <div className="relative w-[60px] h-[60px] rounded-full bg-gradient-to-br from-[#34A853]/20 to-[#4285F4]/20 border border-[#34A853] flex items-center justify-center shadow-md animate-pulse">
                <div className="absolute inset-0 rounded-full border border-dashed border-[#34A853]/40 animate-spin" style={{ animationDuration: '8s' }} />
                <img src={tenant.avatar} alt={tenant.name} className="w-7 h-7 rounded-full object-cover ring-2 ring-white shadow-xs z-10" />
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#34A853] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white z-20">✓</span>
              </div>
            </div>
          )}
        </div>

        <div className="text-center mt-1">
          <div className="text-[10px] font-['Google_Sans',sans-serif] font-semibold text-[#137333] leading-none">
            {tenant.name} • Paid
          </div>
          <div className="text-[9px] font-mono text-[#444746] leading-none mt-0.5">
            {formatK(tenant?.amount)}
          </div>
        </div>
      </div>
    );
  };

  const renderPendingTenant = (metaphor, tenant, isOverdue) => {
    return (
      <div 
        onClick={() => setSelectedTenant(tenant)}
        className="flex flex-col items-center cursor-pointer group hover:scale-[1.03] active:scale-[0.97] transition-transform"
      >
        <div className="relative flex items-center justify-center w-full h-[64px]">
          {metaphor === 'switches' && (
            isOverdue ? (
              <div className="relative flex items-center justify-center">
                <ModularSwitchOffHorizontalSVG className="w-[145px] h-[64px]" />
                <div className="absolute left-2.5 top-1/2 -translate-y-1/2">
                  <div className="relative">
                    <img src={tenant.avatar} alt={tenant.name} className="w-8 h-8 rounded-full object-cover filter grayscale contrast-125 ring-2 ring-[#ef4444]" />
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#ef4444] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white">!</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className={`relative flex items-center justify-center ${switchToggled ? 'animate-switch-spark' : ''}`}>
                <ModularSwitchFieryHorizontalSVG className="w-[145px] h-[64px]" />
                <div className="absolute left-2.5 top-1/2 -translate-y-1/2">
                  <div className="relative">
                    <img src={tenant.avatar} alt={tenant.name} className="w-8 h-8 rounded-full object-cover filter grayscale contrast-125 ring-2 ring-[#f59e0b]" />
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#f59e0b] rounded-full flex items-center justify-center text-[7px] text-black font-bold ring-1 ring-white">!</span>
                  </div>
                </div>
                <div className="absolute right-3 -bottom-1 pointer-events-none">
                  <div className="w-4 h-4 rounded-full bg-[#f59e0b]/20 animate-ping" />
                </div>
              </div>
            )
          )}

          {metaphor === 'windows' && (
            isOverdue ? (
              <div className="relative">
                <DarkApartmentWindowSVG className="w-[145px] h-[64px]" />
                <div className="absolute inset-0 flex items-center justify-center pt-1.5">
                  <div className="relative">
                    <img src={tenant.avatar} alt={tenant.name} className="w-6 h-6 rounded-full object-cover filter grayscale contrast-125 ring-2 ring-[#ef4444]" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#ef4444] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white">!</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative animate-window-flicker">
                <FieryApartmentWindowSVG className="w-[145px] h-[64px]" />
                <div className="absolute inset-0 flex items-center justify-center pt-1.5">
                  <div className="relative">
                    <img src={tenant.avatar} alt={tenant.name} className="w-6 h-6 rounded-full object-cover filter grayscale contrast-125 ring-2 ring-[#f59e0b]" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#f59e0b] rounded-full flex items-center justify-center text-[7px] text-black font-bold ring-1 ring-white">!</span>
                  </div>
                </div>
              </div>
            )
          )}

          {metaphor === 'doors' && (
            <div className="relative flex items-center justify-center">
              <RoomDoorSVG 
                primaryColor={isOverdue ? "#475569" : "#d97706"}
                accentColor={isOverdue ? "#1e293b" : "#92400e"}
                glowColor={isOverdue ? "#475569" : "#f59e0b"}
                doorNumber={isOverdue ? "301" : "302"}
                isLocked={true}
                isOverdue={isOverdue}
                isDueSoon={!isOverdue}
                className="w-16 h-18"
              />
              <div className="absolute top-1 left-1/2 -translate-x-1/2">
                <div className="relative">
                  <img src={tenant.avatar} alt={tenant.name} className={`w-7 h-7 rounded-full object-cover filter grayscale contrast-125 ring-2 ${isOverdue ? 'ring-[#ef4444]' : 'ring-[#f59e0b]'}`} />
                  <span className={`absolute -top-1 -right-1 w-3.5 h-3.5 ${isOverdue ? 'bg-[#ef4444]' : 'bg-[#f59e0b]'} rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white`}>!</span>
                </div>
              </div>
            </div>
          )}

          {metaphor === 'keys' && (
            <div className="relative flex items-center justify-center">
              <KeyFobSVG 
                primaryColor={isOverdue ? "#475569" : "#d97706"}
                accentColor={isOverdue ? "#1e293b" : "#92400e"}
                glowColor={isOverdue ? "#475569" : "#f59e0b"}
                roomNumber={isOverdue ? "301" : "302"}
                isOverdue={isOverdue}
                isDueSoon={!isOverdue}
                className="w-16 h-18"
              />
              <div className="absolute top-2 left-1/2 -translate-x-1/2">
                <div className="relative">
                  <img src={tenant.avatar} alt={tenant.name} className={`w-7 h-7 rounded-full object-cover filter grayscale contrast-125 ring-2 ${isOverdue ? 'ring-[#ef4444]' : 'ring-[#f59e0b]'}`} />
                  <span className={`absolute -top-1 -right-1 w-3.5 h-3.5 ${isOverdue ? 'bg-[#ef4444]' : 'bg-[#f59e0b]'} rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white`}>!</span>
                </div>
              </div>
            </div>
          )}

          {metaphor === 'tickets' && (
            isOverdue ? (
              <div className="relative flex items-center justify-center">
                <TornDarkTicketSVG className="w-[140px] h-[64px]" />
                <div className="absolute left-[38px] top-1/2 -translate-y-1/2">
                  <div className="relative">
                    <img src={tenant.avatar} alt={tenant.name} className="w-7 h-7 rounded-full object-cover filter grayscale contrast-125 ring-2 ring-[#ef4444]" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#ef4444] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white">!</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative flex items-center justify-center">
                <BurningAmberTicketSVG className="w-[140px] h-[64px]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <img src={tenant.avatar} alt={tenant.name} className="w-7 h-7 rounded-full object-cover filter grayscale contrast-125 ring-2 ring-[#f59e0b]" />
                    <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#f59e0b] rounded-full flex items-center justify-center text-[7px] text-black font-bold ring-1 ring-white">!</span>
                  </div>
                </div>
              </div>
            )
          )}

          {metaphor === 'clothes' && (
            isOverdue ? (
              <div className="relative flex items-center justify-center">
                <DampCharcoalShirtSVG />
                <div className="absolute top-2 left-1/2 -translate-x-1/2">
                  <div className="relative">
                    <img src={tenant.avatar} alt={tenant.name} className="w-6 h-6 rounded-full object-cover filter grayscale contrast-125 ring-2 ring-[#ef4444]" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#ef4444] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white">!</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative flex items-center justify-center">
                <WrinkledLaundryPuddleSVG className="w-[145px] h-[64px]" />
                <div className="absolute top-2 left-1/2 -translate-x-1/2">
                  <div className="relative">
                    <img src={tenant.avatar} alt={tenant.name} className="w-6 h-6 rounded-full object-cover filter grayscale contrast-125 ring-2 ring-[#f59e0b]" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#f59e0b] rounded-full flex items-center justify-center text-[7px] text-black font-bold ring-1 ring-white">!</span>
                  </div>
                </div>
              </div>
            )
          )}

          {metaphor === 'spices' && (
            isOverdue ? (
              <div className="relative flex items-center justify-center">
                <HorizontalGlassJarSVG className="w-[145px] h-[64px]" />
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <div className="relative">
                    <img src={tenant.avatar} alt={tenant.name} className="w-7 h-7 rounded-full object-cover filter grayscale contrast-125 ring-2 ring-[#ef4444]" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#ef4444] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white">!</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="relative flex items-center justify-center">
                <SpillingSpiceJarSVG className="w-[145px] h-[64px]" />
                <div className="absolute left-3 top-1/2 -translate-y-1/2">
                  <div className="relative">
                    <img src={tenant.avatar} alt={tenant.name} className="w-7 h-7 rounded-full object-cover filter grayscale contrast-125 ring-2 ring-[#f59e0b]" />
                    <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#f59e0b] rounded-full flex items-center justify-center text-[7px] text-black font-bold ring-1 ring-white">!</span>
                  </div>
                </div>
              </div>
            )
          )}

          {metaphor === 'beer' && (
            <div className="relative flex items-center justify-center">
              <BeerBottleSVG 
                glowColor={isOverdue ? "#475569" : "#f59e0b"} 
                labelBorder={isOverdue ? "#64748b" : "#f59e0b"} 
                isOverdue={isOverdue} 
                isDueSoon={!isOverdue} 
                className="w-[58px] h-[90px]" 
              />
              <div className="absolute inset-0 flex items-center justify-center translate-y-3">
                <div className="relative">
                  <img src={tenant.avatar} alt={tenant.name} className={`w-6 h-6 rounded-full object-cover filter grayscale contrast-125 ring-2 ${isOverdue ? 'ring-[#ef4444]' : 'ring-[#f59e0b]'}`} />
                  <span className={`absolute -top-1 -right-1 w-3 h-3 ${isOverdue ? 'bg-[#ef4444]' : 'bg-[#f59e0b]'} rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white`}>!</span>
                </div>
              </div>
            </div>
          )}

          {metaphor === 'lanterns' && (
            <div className="relative flex items-center justify-center">
              <DiwaliLanternSVG 
                primaryColor={isOverdue ? "#475569" : "#d97706"}
                secondaryColor={isOverdue ? "#1e293b" : "#92400e"}
                glowColor={isOverdue ? "#475569" : "#f59e0b"}
                isOverdue={isOverdue}
                isDueSoon={!isOverdue}
                className="w-16 h-18"
              />
              <div className="absolute top-2 left-1/2 -translate-x-1/2">
                <div className="relative">
                  <img src={tenant.avatar} alt={tenant.name} className={`w-6 h-6 rounded-full object-cover filter grayscale contrast-125 ring-2 ${isOverdue ? 'ring-[#ef4444]' : 'ring-[#f59e0b]'}`} />
                  <span className={`absolute -top-1 -right-1 w-3 h-3 ${isOverdue ? 'bg-[#ef4444]' : 'bg-[#f59e0b]'} rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white`}>!</span>
                </div>
              </div>
            </div>
          )}

          {metaphor === 'orbit' && (
            <div className="relative flex items-center justify-center">
              <div className={`relative w-[60px] h-[60px] rounded-full ${isOverdue ? 'bg-red-500/15 border-red-500' : 'bg-amber-500/15 border-amber-500'} border flex items-center justify-center shadow-md animate-pulse`}>
                <div className={`absolute inset-0 rounded-full border border-dashed ${isOverdue ? 'border-red-500/40' : 'border-amber-500/40'} animate-spin`} style={{ animationDuration: '6s' }} />
                <img src={tenant.avatar} alt={tenant.name} className={`w-7 h-7 rounded-full object-cover filter grayscale contrast-125 ring-2 ${isOverdue ? 'ring-[#ef4444]' : 'ring-[#f59e0b]'}`} />
                <span className={`absolute -top-1 -right-1 w-3.5 h-3.5 ${isOverdue ? 'bg-[#ef4444]' : 'bg-[#f59e0b]'} rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white`}>!</span>
              </div>
            </div>
          )}
        </div>

        <div className="text-center mt-1">
          <div className={`text-[10px] font-['Google_Sans',sans-serif] font-semibold leading-none ${isOverdue ? 'text-[#c5221f]' : 'text-[#b06000]'}`}>
            {tenant.name} • {isOverdue ? 'Overdue' : 'Due soon'}
          </div>
          <div className="text-[9px] font-mono text-[#444746] leading-none mt-0.5">
            {formatK(tenant?.amount)}
          </div>
        </div>
      </div>
    );
  };

  const renderNudgeButton = (metaphor) => {
    if (metaphor === 'switches') {
      return (
        <div 
          onClick={handleSwitchToggle}
          className="w-full flex items-center justify-between cursor-pointer group select-none active:scale-98 transition-all bg-[#edf2fa] hover:bg-[#d3e3fd] border border-[#c2e7ff] px-3 py-1.5 rounded-full shadow-2xs"
          title="Toggle switch to power on and send rent reminder"
        >
          <div className="flex items-center space-x-1.5">
            <span className="text-[11px] font-['Google_Sans',sans-serif] font-medium text-[#0b57d0]">
              {switchToggled ? 'Switch Flipped & Nudge Sent ⚡' : 'Swipe Switch to Power On & Nudge'}
            </span>
            <span className="text-xs">⚡</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <div className={`relative w-12 h-6 rounded-full p-0.5 transition-colors duration-300 flex items-center ${switchToggled ? 'bg-[#34A853]' : 'bg-[#d3e3fd]'}`}>
              <div className={`w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center transform transition-transform duration-300 ${switchToggled ? 'translate-x-6' : 'translate-x-0'}`}>
                <span className="text-[10px] font-bold text-[#0b57d0]">G</span>
              </div>
            </div>
            <span className="text-base transform group-hover:scale-110 transition-transform">👆</span>
          </div>
        </div>
      );
    }

    if (metaphor === 'windows') {
      return (
        <div 
          onClick={handleWindowKnock}
          className="w-full flex items-center justify-between cursor-pointer group select-none active:scale-98 transition-all bg-[#edf2fa] hover:bg-[#d3e3fd] border border-[#c2e7ff] px-3 py-1.5 rounded-full shadow-2xs"
          title="Swipe to knock on windows and send rent reminder"
        >
          <div className="flex items-center space-x-1.5">
            <span className="text-[11px] font-['Google_Sans',sans-serif] font-medium text-[#0b57d0]">
              {windowKnocked ? 'Window Knocked & Nudged ✓' : 'Swipe to Tap Windows & Nudge'}
            </span>
            <span className="text-xs">🚪</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <GoogleWindowBeaconSVG isKnocking={windowKnocked} className="w-5 h-5" />
            <span className="text-base transform group-hover:scale-110 transition-transform">👆</span>
          </div>
        </div>
      );
    }

    if (metaphor === 'doors') {
      return (
        <div 
          onClick={handleDoorbellRing}
          className="w-full flex items-center justify-between cursor-pointer group select-none active:scale-98 transition-all bg-[#edf2fa] hover:bg-[#d3e3fd] border border-[#c2e7ff] px-3 py-1.5 rounded-full shadow-2xs"
        >
          <div className="flex items-center space-x-1.5">
            <span className="text-[11px] font-['Google_Sans',sans-serif] font-medium text-[#0b57d0]">
              {doorbellRung ? 'Doorbell Rung & Nudged ✓' : 'Swipe to Ring Bell & Nudge'}
            </span>
            <span className="text-xs">🔔</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <GoogleDoorbellSVG isRinging={doorbellRung} className="w-5 h-5" />
            <span className="text-base transform group-hover:scale-110 transition-transform">👆</span>
          </div>
        </div>
      );
    }

    if (metaphor === 'keys') {
      return (
        <div 
          onClick={handleKeyHook}
          className="w-full flex items-center justify-between cursor-pointer group select-none active:scale-98 transition-all bg-[#edf2fa] hover:bg-[#d3e3fd] border border-[#c2e7ff] px-3 py-1.5 rounded-full shadow-2xs"
        >
          <div className="flex items-center space-x-1.5">
            <span className="text-[11px] font-['Google_Sans',sans-serif] font-medium text-[#0b57d0]">
              {keyHooked ? 'Master Key Hooked ✓' : 'Swipe to Hook Key & Nudge'}
            </span>
            <span className="text-xs">🔑</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <GoogleMasterKeySVG isHooking={keyHooked} className="w-6 h-6" />
            <span className="text-base transform group-hover:scale-110 transition-transform">👆</span>
          </div>
        </div>
      );
    }

    if (metaphor === 'tickets') {
      return (
        <div 
          onClick={handleTicketPunch}
          className="w-full flex items-center justify-between cursor-pointer group select-none active:scale-98 transition-all bg-[#edf2fa] hover:bg-[#d3e3fd] border border-[#c2e7ff] px-3 py-1.5 rounded-full shadow-2xs"
        >
          <div className="flex items-center space-x-1.5">
            <span className="text-[11px] font-['Google_Sans',sans-serif] font-medium text-[#0b57d0]">
              {ticketPunched ? 'Ticket Punched & Nudge Sent 🎟️' : 'Swipe Movie Ticket Puncher to Nudge 🎟️'}
            </span>
            <span className="text-xs">🎟️</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <GoogleTicketPuncherSVG isPunching={ticketPunched} className="w-5 h-5" />
            <span className="text-base transform group-hover:scale-110 transition-transform">👆</span>
          </div>
        </div>
      );
    }

    if (metaphor === 'clothes') {
      return (
        <div 
          onClick={handlePegSwipe}
          className="w-full flex items-center justify-between cursor-pointer group select-none active:scale-98 transition-all bg-[#edf2fa] hover:bg-[#d3e3fd] border border-[#c2e7ff] px-3 py-1.5 rounded-full shadow-2xs"
        >
          <div className="flex items-center space-x-1.5">
            <span className="text-[11px] font-['Google_Sans',sans-serif] font-medium text-[#0b57d0]">
              {clothesPegSwiped ? 'Peg Swiped & Clothed ✓' : 'Swipe Clothespin to Pin & Nudge'}
            </span>
            <span className="text-xs">👕</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <ClothespinPegSVG color="#3b82f6" isGlowing={clothesPegSwiped} className="w-4 h-6" />
            <span className="text-base transform group-hover:scale-110 transition-transform">👆</span>
          </div>
        </div>
      );
    }

    if (metaphor === 'spices') {
      return (
        <div 
          onClick={handleSpoonSwipe}
          className="w-full flex items-center justify-between cursor-pointer group select-none active:scale-98 transition-all bg-[#edf2fa] hover:bg-[#d3e3fd] border border-[#c2e7ff] px-3 py-1.5 rounded-full shadow-2xs"
        >
          <div className="flex items-center space-x-1.5">
            <span className="text-[11px] font-['Google_Sans',sans-serif] font-medium text-[#0b57d0]">
              {spoonSwiped ? 'Masala Scooped & Nudged ✓' : 'Swipe Masala Spoon to Nudge'}
            </span>
            <span className="text-xs">🧂</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <MasalaSpoonSVG isScooping={spoonSwiped} className="w-5 h-7" />
            <span className="text-base transform group-hover:scale-110 transition-transform">👆</span>
          </div>
        </div>
      );
    }

    if (metaphor === 'beer') {
      return (
        <div 
          onClick={handleBottlePop}
          className="w-full flex items-center justify-between cursor-pointer group select-none active:scale-98 transition-all bg-[#edf2fa] hover:bg-[#d3e3fd] border border-[#c2e7ff] px-3 py-1.5 rounded-full shadow-2xs"
        >
          <div className="flex items-center space-x-1.5">
            <span className="text-[11px] font-['Google_Sans',sans-serif] font-medium text-[#0b57d0]">
              {bottlePopped ? 'Beer Popped & Nudged 🍺' : 'Open Bottle to Pop & Nudge'}
            </span>
            <span className="text-xs">🍺</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <GoogleBottleOpenerSVG isPopping={bottlePopped} className="w-5 h-5" />
            <span className="text-base transform group-hover:scale-110 transition-transform">👆</span>
          </div>
        </div>
      );
    }

    if (metaphor === 'lanterns') {
      return (
        <div 
          onClick={handleLanternLight}
          className="w-full flex items-center justify-between cursor-pointer group select-none active:scale-98 transition-all bg-[#edf2fa] hover:bg-[#d3e3fd] border border-[#c2e7ff] px-3 py-1.5 rounded-full shadow-2xs"
        >
          <div className="flex items-center space-x-1.5">
            <span className="text-[11px] font-['Google_Sans',sans-serif] font-medium text-[#0b57d0]">
              {lanternLit ? 'Diya Lit & Joy Sent 🏮' : 'Swipe to Light Diya & Nudge'}
            </span>
            <span className="text-xs">🏮</span>
          </div>
          <div className="flex items-center space-x-1.5">
            <GoogleDiyaLighterSVG isLighting={lanternLit} className="w-5 h-5" />
            <span className="text-base transform group-hover:scale-110 transition-transform">👆</span>
          </div>
        </div>
      );
    }

    return (
      <div 
        onClick={handleBulkRemindAll}
        className="w-full flex items-center justify-between cursor-pointer group select-none active:scale-98 transition-all bg-[#edf2fa] hover:bg-[#d3e3fd] border border-[#c2e7ff] px-3 py-1.5 rounded-full shadow-2xs"
      >
        <div className="flex items-center space-x-1.5">
          <span className="text-[11px] font-['Google_Sans',sans-serif] font-medium text-[#0b57d0]">
            Pulse Orbit Beacon to Nudge All
          </span>
          <span className="text-xs">🪐</span>
        </div>
        <span className="text-base transform group-hover:scale-110 transition-transform">👆</span>
      </div>
    );
  };

  const getFrameBgClass = (m) => {
    switch (m) {
      case 'switches': return 'bg-white border-[#d3e3fd]';
      case 'windows': return 'bg-gradient-to-b from-[#fdfbf7] via-white to-[#f8f9fa] border-[#cbd5e1]';
      case 'doors': return 'bg-gradient-to-b from-[#faf6f0] via-white to-[#f5efe6] border-[#d7ccc8]';
      case 'keys': return 'bg-gradient-to-b from-[#f8fafc] via-white to-[#edf2f7] border-[#cbd5e1]';
      case 'tickets': return 'bg-gradient-to-b from-[#fdf7f7] via-white to-[#fdf2f2] border-[#fecaca]';
      case 'clothes': return 'bg-gradient-to-b from-[#f0f9ff] via-white to-[#e0f2fe] border-[#bae6fd]';
      case 'spices': return 'bg-gradient-to-b from-[#fefce8] via-white to-[#fef9c3] border-[#fef08a]';
      case 'beer': return 'bg-gradient-to-b from-[#f0fdfa] via-white to-[#e6fffa] border-[#99f6e4]';
      case 'lanterns': return 'bg-gradient-to-b from-[#fdf4ff] via-white to-[#fae8ff] border-[#f5d0fe]';
      case 'orbit': return 'bg-gradient-to-b from-[#f0f4f9] via-white to-[#e8f0fe] border-[#b0c4de]';
      default: return 'bg-gradient-to-b from-[#f8fafc] via-white to-[#f1f5f9] border-[#cbd5e1]';
    }
  };

  const getDividerClass = (m) => {
    switch (m) {
      case 'switches': return 'bg-gradient-to-r from-transparent via-[#cbd5e1] to-transparent';
      case 'windows': return 'bg-gradient-to-r from-[#94a3b8] via-[#cbd5e1] to-[#94a3b8]';
      case 'doors': return 'bg-gradient-to-r from-[#a1887f] via-[#d7ccc8] to-[#a1887f]';
      case 'keys': return 'bg-gradient-to-r from-[#94a3b8] via-[#cbd5e1] to-[#94a3b8]';
      case 'tickets': return 'border-b-2 border-dashed border-[#f87171]';
      case 'clothes': return 'bg-gradient-to-r from-sky-400 via-sky-300 to-sky-400';
      case 'spices': return 'bg-gradient-to-r from-[#b45309] via-[#d97706] to-[#b45309]';
      case 'beer': return 'bg-gradient-to-r from-[#38bdf8] via-[#bae6fd] to-[#38bdf8]';
      case 'lanterns': return 'bg-gradient-to-r from-[#f59e0b] via-[#ec4899] to-[#f59e0b]';
      case 'orbit': return 'bg-gradient-to-r from-[#34A853] via-[#4285F4] to-[#1a73e8]';
      default: return 'bg-gradient-to-r from-[#34A853] via-[#4285F4] to-[#34A853]';
    }
  };
  return (
    <div className="relative w-full h-full bg-[#f8fafd] text-[#1f1f1f] flex flex-col justify-between overflow-hidden select-none font-['Google_Sans',sans-serif]">
      
      {/* Toast Notification */}
      {showSuccessToast && (
        <div className="absolute top-12 left-1/2 -translate-x-1/2 z-50 bg-[#1f1f1f] border border-[#444746] text-white text-xs font-medium px-4 py-2 rounded-full shadow-xl flex items-center space-x-2 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-[#34A853] shrink-0" />
          <span>{showSuccessToast}</span>
        </div>
      )}

      {/* 1. TOP HEADER: GPay Logo + Mode Switcher + Title + Urgency + Exact Progress */}
      <div className="pt-2.5 px-4 pb-1 z-30 shrink-0 bg-white/80 backdrop-blur-md border-b border-[#e0e2ec]/60">
        
        {/* Top Bar Row: Back Button, Centered GPay Logo, Mode Switcher */}
        <div className="relative flex items-center justify-between">
          <button
            onClick={onToggleHistoryView || onBack}
            className="p-2 -ml-1 rounded-full hover:bg-[#f0f4f9] text-[#1f1f1f] transition-colors focus:outline-none"
            title="Back to Transactions"
          >
            <ArrowLeft className="w-5 h-5 stroke-[2.2]" />
          </button>

          {/* Centered Google Pay Brand Logo */}
          <div className="flex items-center justify-center py-0.5 cursor-pointer">
            <GooglePayLogo className="h-6" />
          </div>

          {/* Visual Presentation Spectrum Slider: 1 to 10 Scale with Live Decimal Badge */}
          <div className="flex items-center space-x-1.5 sm:space-x-2 bg-[#edf2fa] hover:bg-[#e4ebf7] transition-all px-2.5 sm:px-3 py-1.5 rounded-full border border-[#d3e3fd] shadow-2xs">
            <span className="text-[10px] font-['Google_Sans',sans-serif] font-bold text-[#5e5e5e] shrink-0 select-none">
              1
            </span>
            <input
              type="range"
              min="1"
              max="10"
              step="0.1"
              value={visualLevel}
              onChange={(e) => setVisualLevel(parseFloat(parseFloat(e.target.value).toFixed(1)))}
              className="visual-spectrum-slider w-24 sm:w-32 cursor-pointer"
              title="Slide to adjust visual presentation scale (1 to 10)"
              aria-label="Visual presentation scale slider"
            />
            <span className="text-[10px] font-['Google_Sans',sans-serif] font-bold text-[#0b57d0] shrink-0 select-none flex items-center space-x-0.5">
              <span>10</span>
              <span className="text-[9px]">✨</span>
            </span>
            <span className="px-1.5 sm:px-2 py-0.5 rounded-full bg-white text-[#0b57d0] font-mono text-[10px] font-bold shadow-2xs border border-[#c2e7ff] min-w-[28px] text-center select-none">
              {visualLevel.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Title & Dynamic Exact Totals */}
        <div className="text-center mt-1.5 pb-1">
          <h1 className="text-xl font-['Google_Sans',sans-serif] font-medium text-[#1f1f1f]">
            PG Rent Tracker
          </h1>

          {/* November Rent Status */}
          <p className="text-xs text-[#444746] font-normal mt-0.5">
            November Rent · <span>{pendingTenants.length > 0 ? `${pendingTenants.length} pending · 5 days left` : 'All settled'}</span>
          </p>

          {/* "Due Date Urgency" or "All Settled" Pill Badge */}
          <div className="mt-1 flex items-center justify-center">
            {pendingTenants.length > 0 ? (
              <span className="px-3 py-0.5 rounded-full bg-[#fce8e6] border border-[#fad2cf] text-[#c5221f] text-[11px] font-medium shadow-2xs">
                Due Date Urgency: 5 days left ({pendingTenants.length} pending)
              </span>
            ) : (
              <span className="px-3 py-0.5 rounded-full bg-[#c4eed0] border border-[#34A853] text-[#137333] text-[11px] font-semibold shadow-2xs flex items-center space-x-1">
                <span>✓</span>
                <span>All Sunshine PG Rents Settled</span>
              </span>
            )}
          </div>

          {/* Milestone Progress Bar with Exact Dynamic Figures */}
          <div className="mt-2 max-w-[290px] mx-auto">
            <div className="text-center text-xs font-semibold text-[#1f1f1f] mb-1">
              <span>₹{totalCollected.toLocaleString('en-IN')} / ₹{totalExpected.toLocaleString('en-IN')} received</span>
            </div>

            {/* Connecting progress track with 3 milestone dots */}
            <div className="relative flex items-center h-4">
              <div className="w-full h-1.5 rounded-full bg-[#e0e2ec] overflow-hidden">
                <div 
                  className="h-full rounded-full bg-gradient-to-r from-[#34A853] via-[#4285F4] to-[#1a73e8] transition-all duration-700"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {/* Node 1: Green Node at Left */}
              <div 
                className="absolute left-[33%] -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#34A853] border-2 border-white shadow-xs flex items-center justify-center" 
                title="Partial target"
              />

              {/* Node 2: Blue Node at Center */}
              <div 
                className="absolute left-[67%] -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#4285F4] border-2 border-white shadow-xs flex items-center justify-center" 
                title="Mid target"
              />

              {/* Node 3: Full Target Node at Right */}
              <div 
                className="absolute right-0 w-3.5 h-3.5 rounded-full bg-[#1a73e8] border-2 border-white shadow-xs flex items-center justify-center" 
                title="Full target ₹90,000"
              />
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================
          UNIVERSAL GENERATIVE UI ENGINE (Slider 1.0 to 9.9)
          Calculates exact element-by-element composition for every 0.1 step!
          1.0 to 2.0: Switches -> Windows
          2.0 to 3.0: Windows -> Doors
          3.0 to 4.0: Doors -> Keys
          4.0 to 5.0: Keys -> Tickets
          5.0 to 6.0: Tickets -> Clothes
          6.0 to 7.0: Clothes -> Spices
          7.0 to 8.0: Spices -> Beer
          8.0 to 9.0: Beer -> Lanterns
          9.0 to 10.0: Lanterns -> Orbit
         ======================================================== */}
      {/* ========================================================
          STAGE: UNIVERSAL GENERATIVE UI ENGINE & ORBIT PLANETARIUM
          Unified stage container with smooth cross-fading & scale morphing.
          Zero unmounting flash: both views transition smoothly via CSS.
         ======================================================== */}
      <div className="relative flex-1 flex flex-col items-center justify-center px-3 my-auto overflow-hidden">
        
        {/* Ambient Radial Glow that smoothly shifts between Metaphor and Celestial Orbit */}
        <div 
          className="absolute w-80 h-80 rounded-full blur-3xl pointer-events-none transition-all duration-700 ease-in-out"
          style={{
            backgroundColor: isPureOrbit ? 'rgba(52, 168, 83, 0.08)' : 'rgba(66, 133, 244, 0.06)',
            transform: isPureOrbit ? 'scale(1.15)' : 'scale(0.95)'
          }}
        />
        <div 
          className="absolute w-80 h-80 rounded-full blur-3xl pointer-events-none transition-all duration-700 ease-in-out"
          style={{
            backgroundColor: isPureOrbit ? 'rgba(66, 133, 244, 0.06)' : 'rgba(52, 168, 83, 0.05)',
            transform: isPureOrbit ? 'scale(1.08)' : 'scale(1.0)'
          }}
        />

        {/* Master Stage Container (w-full max-w-[340px] h-[440px]) */}
        <div className="relative w-full max-w-[340px] h-[440px]">

          {/* VIEW OPTION 1: UNIVERSAL GENERATIVE UI ENGINE (Levels 1.0 to 9.9) */}
          <div 
            className={`absolute inset-0 w-full h-full rounded-[32px] p-3 text-[#1f1f1f] flex flex-col justify-between overflow-hidden transition-all duration-700 ease-in-out shadow-[0_12px_32px_rgba(11,87,208,0.06),0_2px_8px_rgba(0,0,0,0.04)] ${
              isPureOrbit 
                ? 'opacity-0 scale-95 pointer-events-none blur-[1px]' 
                : 'opacity-100 scale-100 pointer-events-auto blur-none'
            } ${getFrameBgClass(frameMetaphor)}`}
          >
            {/* Ambient Cosmic Underlay when approaching Orbit (levels 9.0 to 9.9) */}
            {baseLevel === 9 && (
              <div 
                className="absolute inset-0 pointer-events-none flex items-center justify-center transition-opacity duration-500"
                style={{ opacity: step * 0.08 }}
              >
                <svg className="w-[300px] h-[300px]" viewBox="0 0 300 300">
                  <circle cx="150" cy="150" r="130" fill="none" stroke="#EA4335" strokeWidth="1" strokeDasharray="4 6" strokeOpacity="0.4" />
                  <circle cx="150" cy="150" r="104" fill="none" stroke="#FBBC05" strokeWidth="1" strokeDasharray="5 7" strokeOpacity="0.4" />
                  <circle cx="150" cy="150" r="76" fill="none" stroke="#34A853" strokeWidth="1.2" strokeOpacity="0.5" />
                </svg>
              </div>
            )}

            {/* Header: Title & Exact Generative Ratio Badges */}
            <div className="relative pt-0.5 pb-0.5 text-center shrink-0 z-20">
              <div className="flex items-center justify-center space-x-1 mb-0.5">
                <span className="text-[10px] font-['Google_Sans',sans-serif] font-bold text-[#0b57d0] bg-[#edf2fa] px-2.5 py-0.5 rounded-full border border-[#d3e3fd]">
                  Generative UI • Level {visualLevel.toFixed(1)}
                </span>
              </div>
              <h3 className="font-['Google_Sans',sans-serif] font-semibold text-[14px] text-[#1f1f1f] tracking-tight">
                {step === 0 
                  ? `The ${baseMeta.name} Tracker` 
                  : step === 10
                  ? `The ${nextMeta.name} Tracker`
                  : `${baseMeta.name} & ${nextMeta.name} Spectrum`}
              </h3>

              {/* Exact Percentage Badge & Element Count Breakdown */}
              <div className="flex items-center justify-center mt-1 space-x-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-[#e8f0fe] border border-[#d3e3fd] text-[10px] font-bold text-[#0b57d0] shadow-2xs">
                  {basePercent}% {baseMeta.name} • {nextPercent}% {nextMeta.name}
                </span>
                <span className="text-[10px] font-mono text-[#444746] bg-[#f0f4f9] px-2 py-0.5 rounded-full border border-[#e0e2ec]">
                  {baseMeta.icon} {baseCount} : {nextMeta.icon} {nextCount}
                </span>
              </div>

              {/* Twinkling ambient sparkles */}
              <div className="flex items-center justify-between px-3 mt-1 text-xs select-none pointer-events-none opacity-80">
                <div className="animate-pulse flex items-center space-x-1">
                  <span className="text-[10px]">{baseMeta.icon}</span>
                  <span className="text-[9px] text-amber-500">✨</span>
                </div>
                <span className="text-[10px] text-sky-500 font-bold">{step >= 5 ? nextMeta.icon : baseMeta.icon}</span>
                <div className="animate-pulse flex items-center space-x-1" style={{ animationDelay: '1.2s' }}>
                  <span className="text-[9px] text-teal-500">✨</span>
                  <span className="text-[10px]">{nextMeta.icon}</span>
                </div>
              </div>
            </div>

            {/* 1. TOP ROW: DYNAMIC PAID TENANTS */}
            <div className="relative pt-0.5 pb-0.5">
              <div className={`grid gap-1 items-center transition-all duration-500 ${
                paidTenants.length <= 4 
                  ? 'grid-cols-4' 
                  : paidTenants.length === 5 
                    ? 'grid-cols-5' 
                    : 'grid-cols-6'
              }`}>
                {paidTenants.map((t, idx) => (
                  <div key={t.id} className="transition-all duration-500 animate-in fade-in zoom-in-95">
                    {renderPaidTenant(getTenantMetaphor(t), t, idx)}
                  </div>
                ))}
              </div>

              {/* 10. STRUCTURAL DIVIDER */}
              <div className={`w-full mt-2 h-1 rounded-full ${getDividerClass(dividerMetaphor)}`} />
            </div>

            {/* 7. MIDDLE INTERACTIVE NUDGE CONTROLLER */}
            <div className="relative py-1 flex items-center justify-center px-1 shrink-0">
              {renderNudgeButton(nudgeMetaphor)}
            </div>

            {/* LOWER FLOOR (Pending Tenants or 100% Settled Celebration) */}
            {pendingTenants.length > 0 ? (
              <div className={`grid gap-2 px-1 pb-1 transition-all duration-500 ${
                pendingTenants.length === 1 
                  ? 'grid-cols-1 max-w-[200px] mx-auto w-full' 
                  : 'grid-cols-2'
              }`}>
                {pendingTenants.map((t) => (
                  <div key={t.id} className="transition-all duration-500 animate-in fade-in">
                    {renderPendingTenant(getTenantMetaphor(t), t, t.status === 'overdue')}
                  </div>
                ))}
              </div>
            ) : (
              <div className="px-3 py-2.5 rounded-2xl bg-[#c4eed0]/40 border border-[#34A853]/40 text-center my-1 animate-in zoom-in-95">
                <span className="text-xs font-['Google_Sans',sans-serif] font-bold text-[#137333] flex items-center justify-center space-x-1.5">
                  <span className="text-base">🎉</span>
                  <span>All 6 tenants settled! 100% rent received</span>
                </span>
              </div>
            )}

          </div>

          {/* VIEW OPTION 2: CELESTIAL ROTATING ORBIT PLANETARIUM (Level 10.0) */}
          <div 
            className={`absolute inset-0 w-full h-full rounded-[32px] bg-white border border-[#d3e3fd] p-3 shadow-[0_12px_32px_rgba(11,87,208,0.06),0_2px_8px_rgba(0,0,0,0.04)] text-[#1f1f1f] flex flex-col justify-between items-center overflow-hidden orbit-container transition-all duration-700 ease-in-out ${
              isPureOrbit 
                ? 'opacity-100 scale-100 pointer-events-auto blur-none' 
                : 'opacity-0 scale-105 pointer-events-none blur-[1px]'
            }`}
          >
            {/* Header: Title & Celestial Orbit Stars */}
            <div className="relative pt-0.5 pb-0.5 text-center shrink-0">
              <h3 className="font-['Google_Sans',sans-serif] font-semibold text-[14px] text-[#1f1f1f] tracking-tight">
                The Celestial Planetarium Tracker
              </h3>
              <div className="flex items-center justify-between px-3 mt-0.5 text-xs select-none pointer-events-none opacity-80">
                <span className="text-[10px] text-amber-500">🪐</span>
                <span className="text-xs text-sky-400 animate-pulse">✨</span>
                <span className="text-[10px] text-emerald-500">⭐</span>
              </div>
            </div>

            {/* Standardized 300x300 Planetarium Canvas Container */}
            <div className="relative w-[300px] h-[300px] flex items-center justify-center my-auto">
              
              {/* Light Themed Orbit Rings */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 300 300">
                {/* Outer Orbit (Overdue / Pending) */}
                <circle cx="150" cy="150" r="130" fill="none" stroke="#EA4335" strokeWidth="1.2" strokeOpacity="0.25" />
                <circle cx="150" cy="150" r="130" fill="none" stroke="#EA4335" strokeWidth="1.4" strokeDasharray="5 7" strokeOpacity="0.5" />
                
                {/* Mid Orbit (Due Soon) */}
                <circle cx="150" cy="150" r="104" fill="none" stroke="#FBBC05" strokeWidth="1.2" strokeOpacity="0.25" />
                <circle cx="150" cy="150" r="104" fill="none" stroke="#FBBC05" strokeWidth="1.4" strokeDasharray="6 8" strokeOpacity="0.6" />
                
                {/* Inner Orbit (Paid) */}
                <circle cx="150" cy="150" r="76" fill="none" stroke="#34A853" strokeWidth="1.6" strokeOpacity="0.6" />
                <circle cx="150" cy="150" r="54" fill="none" stroke="#34A853" strokeWidth="1.2" strokeOpacity="0.45" />
                
                {/* Central Terminal Background */}
                <circle cx="150" cy="150" r="34" fill="#c4eed0" fillOpacity="0.35" stroke="#34A853" strokeWidth="1.2" strokeOpacity="0.7" />
              </svg>

              {/* Orbiting Comet Particle */}
              <div className="absolute inset-0 pointer-events-none animate-spin-orbit-fast">
                <svg className="w-full h-full" viewBox="0 0 300 300">
                  <path d="M 150 74 A 76 76 0 0 1 226 150" fill="none" stroke="#34A853" strokeWidth="2.8" strokeLinecap="round" />
                  <circle cx="226" cy="150" r="3.5" fill="#137333" />
                </svg>
              </div>

              {/* CENTER CORE: PAID TERMINAL */}
              <div className="relative z-10 w-16 h-16 rounded-full bg-white border-2 border-[#34A853] flex flex-col items-center justify-center text-center shadow-md">
                <Check className="w-3.5 h-3.5 text-[#137333] stroke-[3] mb-0.5" />
                <span className="text-[10px] font-['Google_Sans',sans-serif] font-bold text-[#137333] tracking-tight leading-tight">
                  Paid
                </span>
                <span className="text-[8px] font-['Google_Sans',sans-serif] font-medium text-[#1e8e3e]">
                  Terminal
                </span>
              </div>

              {/* INNER ORBIT: ROTATING DYNAMIC PAID TENANTS */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center animate-orbit-inner">
                {paidTenants.map((tenant, idx) => {
                  const totalPaid = paidTenants.length;
                  const angleDeg = (idx * (360 / totalPaid)) - 90;
                  const angleRad = (angleDeg * Math.PI) / 180;
                  const x = Math.round(76 * Math.cos(angleRad));
                  const y = Math.round(76 * Math.sin(angleRad));

                  return (
                    <div 
                      key={tenant.id}
                      style={{ transform: `translate(${x}px, ${y}px)` }} 
                      className="absolute pointer-events-auto transition-transform duration-700"
                    >
                      <div 
                        onClick={() => setSelectedTenant(tenant)} 
                        className="animate-counter-inner flex flex-col items-center cursor-pointer group hover:scale-105 transition-transform"
                      >
                        <div className="relative">
                          <img 
                            src={tenant.avatar} 
                            alt={tenant.name} 
                            className="w-8 h-8 rounded-full object-cover ring-2 ring-[#34A853] shadow-xs" 
                          />
                          <span className="absolute -top-1 -right-1 w-3 h-3 bg-[#34A853] rounded-full flex items-center justify-center text-[7px] text-white font-bold ring-1 ring-white">✓</span>
                        </div>
                        <div className="mt-0.5 px-1.5 py-0.5 bg-white/95 border border-[#c4eed0] rounded-full shadow-2xs text-center">
                          <span className="text-[8px] font-semibold text-[#1f1f1f] block leading-none">{tenant.name}</span>
                          <span className="text-[7px] font-mono text-[#137333] block leading-none">{formatK(tenant?.amount)}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* OUTER / MID ORBIT: ROTATING PENDING TENANTS */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center animate-orbit-outer">
                {pendingTenants.map((tenant, idx) => {
                  const isOverdue = tenant.status === 'overdue';
                  const radius = isOverdue ? 130 : 104;
                  const totalPending = pendingTenants.length;
                  const angleDeg = (idx * (360 / Math.max(1, totalPending))) + 45;
                  const angleRad = (angleDeg * Math.PI) / 180;
                  const x = Math.round(radius * Math.cos(angleRad));
                  const y = Math.round(radius * Math.sin(angleRad));

                  return (
                    <div 
                      key={tenant.id}
                      style={{ transform: `translate(${x}px, ${y}px)` }} 
                      className="absolute pointer-events-auto transition-transform duration-700"
                    >
                      <div 
                        onClick={() => setSelectedTenant(tenant)} 
                        className="animate-counter-outer flex flex-col items-center cursor-pointer group hover:scale-105 transition-transform"
                      >
                        <div className="relative">
                          <img 
                            src={tenant.avatar} 
                            alt={tenant.name} 
                            className={`w-9 h-9 rounded-full object-cover shadow-xs ring-2 ${
                              isOverdue ? 'ring-[#EA4335]' : 'ring-[#FBBC05]'
                            }`} 
                          />
                          <span className={`absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] font-bold ring-1 ring-white ${
                            isOverdue ? 'bg-[#EA4335] text-white' : 'bg-[#FBBC05] text-black'
                          }`}>!</span>
                        </div>
                        <div className={`text-center mt-0.5 bg-white/95 px-1.5 py-0.5 rounded-full shadow-2xs border ${
                          isOverdue ? 'border-[#fad2cf]' : 'border-[#fddfc8]'
                        }`}>
                          <div className={`text-[8px] font-semibold leading-none ${
                            isOverdue ? 'text-[#c5221f]' : 'text-[#b06000]'
                          }`}>{tenant.name}</div>
                          <div className={`text-[7px] font-mono leading-none ${
                            isOverdue ? 'text-[#c5221f]' : 'text-[#b06000]'
                          }`}>{formatK(tenant?.amount)}</div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Tap Node to Nudge Hint Pill */}
            <div className="pt-0.5 pb-0.5 shrink-0">
              <span className="px-3 py-1 rounded-full bg-[#edf2fa] border border-[#d3e3fd] text-[#0b57d0] text-[11px] font-medium shadow-2xs inline-flex items-center space-x-1">
                <span>Tap node to nudge or mark paid</span>
              </span>
            </div>

          </div>

        </div>

      </div>
      {/* 3. BOTTOM ACTION PILL BUTTONS (Google Pay Consistent) */}
      <div className="px-5 pb-5 pt-2 z-30 shrink-0 bg-white/80 backdrop-blur-md border-t border-[#e0e2ec]/60">
        <div className="grid grid-cols-2 gap-3 max-w-[320px] mx-auto">
          
          {/* Button 1: "Remind Pending" (Primary Google Pay Blue) */}
          <button
            onClick={() => setShowBulkReminderModal(true)}
            className="h-11 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] text-white font-['Google_Sans',sans-serif] font-medium text-xs sm:text-[13px] flex items-center justify-center transition-all shadow-xs active:scale-95 space-x-1.5"
          >
            <Bell className="w-4 h-4" />
            <span>Remind Pending</span>
          </button>

          {/* Button 2: "History Tracker" (Tonal Google Pay Pill) */}
          <button
            onClick={onToggleHistoryView || onBack}
            className="h-11 rounded-full bg-[#edf2fa] hover:bg-[#d3e3fd] text-[#0b57d0] border border-[#c2e7ff] font-['Google_Sans',sans-serif] font-medium text-xs sm:text-[13px] flex items-center justify-center transition-all shadow-2xs active:scale-95 space-x-1.5"
          >
            <span>History Tracker</span>
          </button>
        </div>
      </div>

      {/* MODAL 1: INDIVIDUAL TENANT RECORD & FUNCTIONAL ACTIONS (Google Material 3 Light) */}
      {selectedTenant && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs animate-in fade-in">
          <div className="relative w-full max-w-sm bg-white border border-[#e0e2ec] rounded-t-3xl sm:rounded-3xl p-5 text-[#1f1f1f] shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between pb-2 border-b border-[#e0e2ec]">
              <span className="text-xs uppercase font-['Google_Sans',sans-serif] font-semibold tracking-wider text-[#444746]">
                PG Tenant Record
              </span>
              <button
                onClick={() => setSelectedTenant(null)}
                className="p-1 rounded-full text-[#444746] hover:bg-[#f0f4f9] hover:text-[#1f1f1f]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Info */}
            <div className="flex items-center space-x-3.5">
              <img
                src={selectedTenant.avatar}
                alt={selectedTenant.name}
                className="w-14 h-14 rounded-full object-cover ring-2 ring-[#e0e2ec]"
              />
              <div>
                <h3 className="text-base font-bold text-[#1f1f1f]">{selectedTenant.fullName}</h3>
                <p className="text-xs text-[#444746]">{selectedTenant.room} • {selectedTenant.phone}</p>
                <p className="text-xs font-mono text-[#0b57d0]">{selectedTenant.upiId}</p>
              </div>
            </div>

            {/* Rent Status Card */}
            <div className="p-3.5 rounded-2xl bg-[#f8fafd] border border-[#e0e2ec] space-y-2 text-xs">
              <div className="flex justify-between items-center">
                <span className="text-[#444746]">Monthly Rent:</span>
                <span className="text-base font-bold font-mono text-[#1f1f1f]">
                  ₹{selectedTenant.amount.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-[#444746]">Status:</span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] font-semibold uppercase ${
                  selectedTenant.status === 'paid'
                    ? 'bg-[#c4eed0] text-[#137333] border border-[#a8dab5]'
                    : selectedTenant.status === 'overdue'
                    ? 'bg-[#fce8e6] text-[#c5221f] border border-[#fad2cf]'
                    : 'bg-[#feefe3] text-[#b06000] border border-[#fddfc8]'
                }`}>
                  {selectedTenant.status === 'paid' ? 'Paid ✓' : selectedTenant.status === 'overdue' ? `${selectedTenant.overdueDays} Days Overdue` : 'Due Soon'}
                </span>
              </div>
              {selectedTenant.status === 'paid' ? (
                <div className="flex justify-between items-center pt-1 border-t border-[#e0e2ec] text-[#137333]">
                  <span>Paid on:</span>
                  <span className="font-mono text-xs">{selectedTenant.paymentDate}</span>
                </div>
              ) : (
                <div className="flex justify-between items-center pt-1 border-t border-[#e0e2ec] text-[#444746]">
                  <span>Due Date:</span>
                  <span className="font-mono text-xs font-medium text-[#1f1f1f]">{selectedTenant.dueDate}</span>
                </div>
              )}
            </div>

            {/* Interactive Actions */}
            <div className="space-y-2 pt-1">
              {selectedTenant.status !== 'paid' ? (
                <>
                  <button
                    onClick={() => handleSendReminder(selectedTenant)}
                    className="w-full py-2.5 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] text-white font-medium text-xs flex items-center justify-center space-x-2 shadow-xs transition-transform active:scale-95"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send WhatsApp / UPI Nudge</span>
                  </button>

                  <button
                    onClick={() => handleMarkAsPaid(selectedTenant.id)}
                    className="w-full py-2.5 rounded-full bg-[#137333] hover:bg-[#0f5b28] text-white font-medium text-xs flex items-center justify-center space-x-2 shadow-xs transition-transform active:scale-95"
                  >
                    <Check className="w-4 h-4" />
                    <span>
                      {getMarkAsPaidActionText(getTenantMetaphor(selectedTenant))}
                    </span>
                  </button>
                </>
              ) : (
                <div className="p-3 rounded-2xl bg-[#c4eed0]/50 border border-[#a8dab5] text-center">
                  <p className="text-xs text-[#137333] font-medium flex items-center justify-center space-x-1.5">
                    <CheckCircle2 className="w-4 h-4 text-[#137333]" />
                    <span>
                      {getSettledStatusText(getTenantMetaphor(selectedTenant))}
                    </span>
                  </p>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* MODAL 2: BULK REMIND PENDING TENANTS (Google Material 3 Light) */}
      {showBulkReminderModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-xs animate-in fade-in">
          <div className="relative w-full max-w-sm bg-white border border-[#e0e2ec] rounded-t-3xl sm:rounded-3xl p-5 text-[#1f1f1f] shadow-2xl space-y-4">
            
            <div className="flex items-center justify-between pb-2 border-b border-[#e0e2ec]">
              <div className="flex items-center space-x-2">
                <Bell className="w-4 h-4 text-[#0b57d0]" />
                <h3 className="text-sm font-bold text-[#1f1f1f]">Remind Pending Tenants ({pendingTenants.length})</h3>
              </div>
              <button
                onClick={() => setShowBulkReminderModal(false)}
                className="p-1 rounded-full text-[#444746] hover:bg-[#f0f4f9] hover:text-[#1f1f1f]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#444746]">
              The following tenants have pending rent. Send an instant pre-filled reminder link:
            </p>

            <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
              {pendingTenants.map(t => (
                <div key={t.id} className="p-2.5 rounded-xl bg-[#f8fafd] border border-[#e0e2ec] flex items-center justify-between">
                  <div className="flex items-center space-x-2.5">
                    <img src={t.avatar} alt={t.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <div className="text-xs font-semibold text-[#1f1f1f]">{t.fullName}</div>
                      <div className="text-[10px] text-[#444746]">{t.room} • {t.status === 'overdue' ? `${t.overdueDays}d overdue` : 'due soon'}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-[#c5221f]">₹{t.amount.toLocaleString('en-IN')}</div>
                    <button
                      onClick={() => handleSendReminder(t)}
                      className="text-[10px] text-[#0b57d0] font-medium hover:underline"
                    >
                      {reminderSentMap[t.id] ? 'Sent ✓' : 'Send'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                onClick={handleBulkRemindAll}
                className="w-full py-3 rounded-full bg-[#0b57d0] hover:bg-[#0842a0] text-white font-medium text-xs shadow-xs transition-transform active:scale-95 flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Send WhatsApp & UPI Reminders to All ({pendingTenants.length})</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};