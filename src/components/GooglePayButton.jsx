import React from 'react';
import { GooglePayLogo } from './GooglePayLogo';

/**
 * Brand-Compliant Google Pay Button component
 * Follows Google Pay API Web Brand Guidelines:
 * - Minimum height: 40px (default 48px)
 * - Corner radius: Pill (24px) or standard (4px)
 * - Two official colorways: Dark (Default) & Light (with outline)
 * - Capitalization: "Google Pay"
 * - Clear space requirements
 */
export const GooglePayButton = ({
  action = "pay", // 'pay' | 'buy' | 'donate' | 'plain'
  theme = "dark", // 'dark' | 'light'
  className = "",
  onClick,
  disabled = false,
  fullWidth = false,
  size = "md" // 'sm' (40px) | 'md' (48px) | 'lg' (54px)
}) => {
  const isDark = theme === "dark";
  
  const sizeClasses = {
    sm: "h-10 px-4 text-sm",
    md: "h-12 px-6 text-base",
    lg: "h-14 px-8 text-lg"
  }[size] || "h-12 px-6";

  const getActionText = () => {
    switch (action) {
      case "buy":
        return "Buy with";
      case "pay":
        return "Pay with";
      case "donate":
        return "Donate with";
      case "plain":
      default:
        return null;
    }
  };

  const actionText = getActionText();

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={actionText ? `${actionText} Google Pay` : "Google Pay"}
      className={`
        relative inline-flex items-center justify-center font-medium transition-all duration-200 select-none
        rounded-full cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1a73e8] focus:ring-offset-2
        ${fullWidth ? 'w-full' : 'min-w-[160px]'}
        ${sizeClasses}
        ${isDark 
          ? 'bg-[#000000] text-white hover:bg-[#202124] active:bg-[#3c4043] shadow-sm' 
          : 'bg-[#ffffff] text-[#3c4043] border border-[#747775] hover:bg-[#f8fafd] active:bg-[#f1f3f4] shadow-sm'
        }
        ${disabled ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}
        ${className}
      `}
    >
      {actionText && (
        <span className={`mr-2 font-sans font-medium tracking-tight ${isDark ? 'text-white' : 'text-[#3c4043]'}`}>
          {actionText}
        </span>
      )}
      <GooglePayLogo
        className={size === "sm" ? "h-5" : size === "lg" ? "h-7" : "h-6"}
        variant={isDark ? "white" : "default"}
      />
    </button>
  );
};
