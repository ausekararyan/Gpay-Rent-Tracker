import React, { useState } from 'react';
import { X, ExternalLink, CheckCircle, Info, Shield, Layers, Palette, Eye } from 'lucide-react';
import { GooglePayLogo, GooglePayMark } from './GooglePayLogo';
import { GooglePayButton } from './GooglePayButton';

export const BrandGuidelinesDrawer = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState('buttons'); // 'buttons' | 'branding' | 'receipts' | 'colors'
  const [btnTheme, setBtnTheme] = useState('dark');
  const [btnAction, setBtnAction] = useState('pay');
  const [btnSize, setBtnSize] = useState('md');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-2 sm:p-4 animate-in fade-in">
      <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 bg-white sticky top-0 z-10">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 bg-blue-50 rounded-lg">
              <GooglePayMark className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-gray-900">
                Google Pay Brand Guidelines
              </h2>
              <a
                href="https://developers.google.com/pay/api/web/guides/brand-guidelines"
                target="_blank"
                rel="noreferrer"
                className="text-[11px] text-[#1a73e8] hover:underline flex items-center"
              >
                <span>developers.google.com/pay/api/web/guides/brand-guidelines</span>
                <ExternalLink className="w-2.5 h-2.5 ml-1" />
              </a>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Pills */}
        <div className="flex border-b border-gray-100 px-6 space-x-4 bg-gray-50/70 text-xs font-medium">
          {[
            { id: 'buttons', label: 'Payment Buttons', icon: Layers },
            { id: 'branding', label: 'Typography & Logo', icon: Shield },
            { id: 'receipts', label: 'Receipts & Details', icon: Info },
            { id: 'colors', label: 'Google Palette', icon: Palette },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-3 flex items-center space-x-1.5 border-b-2 transition-all ${
                  active
                    ? 'border-[#1a73e8] text-[#1a73e8] font-semibold'
                    : 'border-transparent text-gray-500 hover:text-gray-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Body */}
        <div className="overflow-y-auto p-6 space-y-6 flex-1 text-xs text-gray-600">
          
          {/* TAB 1: BUTTONS SPECIFICATION */}
          {activeTab === 'buttons' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  Interactive Button Simulator (Web API Guidelines)
                </h3>
                <p className="text-gray-500">
                  Google Pay buttons must adhere to strict sizing, contrast, and typography rules.
                </p>
              </div>

              {/* Live Interactive Preview Box */}
              <div className="p-8 rounded-2xl bg-gray-100/90 border border-gray-200 flex flex-col items-center justify-center space-y-4">
                <span className="text-[10px] uppercase font-bold tracking-wider text-gray-400">
                  Live Rendered Button
                </span>
                <GooglePayButton
                  action={btnAction}
                  theme={btnTheme}
                  size={btnSize}
                  onClick={() => alert(`Triggered "${btnAction}" via Google Pay Web API`)}
                />
                <span className="text-[11px] text-gray-500 font-mono">
                  Height: {btnSize === 'sm' ? '40px (min)' : btnSize === 'md' ? '48px (recommended)' : '54px'} • Radius: 24px (Pill)
                </span>
              </div>

              {/* Controls */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">Theme</label>
                  <select
                    value={btnTheme}
                    onChange={(e) => setBtnTheme(e.target.value)}
                    className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white"
                  >
                    <option value="dark">Dark (Standard Black #000)</option>
                    <option value="light">Light (White with outline #747775)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">Action Type</label>
                  <select
                    value={btnAction}
                    onChange={(e) => setBtnAction(e.target.value)}
                    className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white"
                  >
                    <option value="pay">Pay with Google Pay</option>
                    <option value="buy">Buy with Google Pay</option>
                    <option value="donate">Donate with Google Pay</option>
                    <option value="plain">Logo Only (Mark)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-gray-700 mb-1">Size</label>
                  <select
                    value={btnSize}
                    onChange={(e) => setBtnSize(e.target.value)}
                    className="w-full text-xs p-2 rounded-lg border border-gray-200 bg-white"
                  >
                    <option value="sm">Small (40px minimum)</option>
                    <option value="md">Medium (48px standard)</option>
                    <option value="lg">Large (54px prominent)</option>
                  </select>
                </div>
              </div>

              {/* Guidelines Checklist */}
              <div className="space-y-2">
                <h4 className="font-semibold text-gray-800 text-xs">Official Requirements:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                  <div className="p-2.5 bg-green-50/60 rounded-xl border border-green-100 flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span><strong>Button Size:</strong> Must be equal to or larger than other checkout buttons on your page.</span>
                  </div>
                  <div className="p-2.5 bg-green-50/60 rounded-xl border border-green-100 flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span><strong>Minimum Height:</strong> 40px required minimum, 48px strongly recommended.</span>
                  </div>
                  <div className="p-2.5 bg-green-50/60 rounded-xl border border-green-100 flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span><strong>Official Colors:</strong> Only use official Dark (Black) or Light (White with outline) variants.</span>
                  </div>
                  <div className="p-2.5 bg-green-50/60 rounded-xl border border-green-100 flex items-start space-x-2">
                    <CheckCircle className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                    <span><strong>Clear Space:</strong> Maintain clear margins around the button with no overlapping elements.</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TYPOGRAPHY & LOGO */}
          {activeTab === 'branding' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  Naming and Typography Rules
                </h3>
                <p className="text-gray-500">
                  Strict rules on how to display the brand name and official logo mark.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-2xl space-y-2">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider block">
                    ✓ CORRECT USAGE
                  </span>
                  <div className="text-sm font-semibold text-gray-900">"Google Pay"</div>
                  <p className="text-[11px] text-gray-600">
                    Always capitalize with uppercase <strong>"G"</strong> and uppercase <strong>"P"</strong>, followed by lowercase letters.
                  </p>
                </div>

                <div className="p-4 bg-red-50/70 border border-red-200 rounded-2xl space-y-2">
                  <span className="text-[10px] font-bold text-red-800 uppercase tracking-wider block">
                    ✕ INCORRECT USAGE
                  </span>
                  <div className="text-sm font-semibold text-gray-900 line-through">"GooglePay", "google pay", "GOOGLE PAY"</div>
                  <p className="text-[11px] text-gray-600">
                    Never write without space, all lowercase, or full uppercase unless specifically matching site template.
                  </p>
                </div>
              </div>

              <div className="p-4 bg-gray-50 border border-gray-200 rounded-2xl space-y-3">
                <span className="text-xs font-semibold text-gray-800">Official Vector Mark & Logo</span>
                <div className="flex items-center space-x-6 p-4 bg-white rounded-xl border border-gray-100">
                  <GooglePayLogo className="h-8" />
                  <GooglePayMark className="w-8 h-8" />
                </div>
                <p className="text-[11px] text-gray-500">
                  Never distort, rotate, separate the 'G' mark from 'Pay' inappropriately, or alter the color spectrum.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: RECEIPTS & CONFIRMATIONS */}
          {activeTab === 'receipts' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  Receipts, Invoices, and Order Confirmation Guidelines
                </h3>
                <p className="text-gray-500">
                  How transaction details must be displayed to customers after authorization.
                </p>
              </div>

              <div className="p-4 bg-blue-50/60 border border-blue-200 rounded-2xl space-y-3">
                <h4 className="font-semibold text-blue-900 text-xs">Standard Receipt Display Format:</h4>
                <div className="p-3 bg-white rounded-xl border border-blue-100 space-y-2 font-mono text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Payment method:</span>
                    <span className="text-gray-900 font-semibold">Google Pay (Visa •••• 4092)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Transaction status:</span>
                    <span className="text-emerald-700 font-semibold">Paid with Google Pay</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Google Transaction ID:</span>
                    <span className="text-gray-800">CICAgKDX-4_rEQ</span>
                  </div>
                </div>
                <p className="text-[11px] text-blue-800">
                  Never display raw full credit card numbers or sensitive credentials. Always include the masked card network indicator and the phrase "with Google Pay".
                </p>
              </div>
            </div>
          )}

          {/* TAB 4: OFFICIAL COLORS */}
          {activeTab === 'colors' && (
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-gray-900 mb-1">
                  Official Google Color Palette
                </h3>
                <p className="text-gray-500">
                  Official hex codes used in Google Pay and Material 3 design systems.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-white rounded-xl border border-gray-200 text-center">
                  <div className="w-full h-10 rounded-lg bg-[#4285F4] mb-2" />
                  <span className="font-bold text-gray-800 block text-xs">Google Blue</span>
                  <span className="font-mono text-[10px] text-gray-500">#4285F4</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-gray-200 text-center">
                  <div className="w-full h-10 rounded-lg bg-[#EA4335] mb-2" />
                  <span className="font-bold text-gray-800 block text-xs">Google Red</span>
                  <span className="font-mono text-[10px] text-gray-500">#EA4335</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-gray-200 text-center">
                  <div className="w-full h-10 rounded-lg bg-[#FBBC04] mb-2" />
                  <span className="font-bold text-gray-800 block text-xs">Google Yellow</span>
                  <span className="font-mono text-[10px] text-gray-500">#FBBC04</span>
                </div>
                <div className="p-3 bg-white rounded-xl border border-gray-200 text-center">
                  <div className="w-full h-10 rounded-lg bg-[#34A853] mb-2" />
                  <span className="font-bold text-gray-800 block text-xs">Google Green</span>
                  <span className="font-mono text-[10px] text-gray-500">#34A853</span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between text-xs">
          <span className="text-gray-500">
            Adheres to Google Pay Web Integration Standards v2.0
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#1a73e8] hover:bg-[#174ea6] text-white rounded-full font-medium"
          >
            Got it
          </button>
        </div>

      </div>
    </div>
  );
};
