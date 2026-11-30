import React, { useState } from 'react';
import { initialTransactions, currentUser } from './data/mockData';
import { HomeScreen } from './components/HomeScreen';
import { TransactionHistoryScreen } from './components/TransactionHistoryScreen';
import { PhoneFrame } from './components/PhoneFrame';
import { TransactionDetailModal } from './components/TransactionDetailModal';
import { ScanQRModal } from './components/ScanQRModal';
import { SendMoneyModal } from './components/SendMoneyModal';
import { CheckBalanceModal } from './components/CheckBalanceModal';
import { ScratchCardModal } from './components/ScratchCardModal';
import { BrandGuidelinesDrawer } from './components/BrandGuidelinesDrawer';

export function App() {
  const [currentScreen, setCurrentScreen] = useState('home'); // 'home' | 'history'
  const [historyViewMode, setHistoryViewMode] = useState('ledger'); // 'ledger' | 'orbit'
  const [transactions, setTransactions] = useState(initialTransactions);
  const [isDeviceMode, setIsDeviceMode] = useState(true);

  // Modals state
  const [selectedTransaction, setSelectedTransaction] = useState(null);
  const [isScanOpen, setIsScanOpen] = useState(false);
  const [sendMoneyRecipient, setSendMoneyRecipient] = useState(null);
  const [isCheckBalanceOpen, setIsCheckBalanceOpen] = useState(false);
  const [isScratchCardOpen, setIsScratchCardOpen] = useState(false);
  const [isGuidelinesOpen, setIsGuidelinesOpen] = useState(false);

  // Handle when a payment is executed
  const handlePaymentComplete = (newTxn) => {
    setTransactions(prev => [newTxn, ...prev]);
  };

  // Handle pay again action from receipt modal
  const handlePayAgain = (txn) => {
    setSendMoneyRecipient({
      name: txn.recipientName,
      upiId: txn.recipientHandle,
      amount: txn.amount,
      note: txn.note,
      avatar: txn.avatar,
      avatarBg: txn.avatarBg,
      initials: txn.initials,
      isMerchant: txn.isMerchant
    });
  };

  // Handle QR scan success
  const handleScanSuccess = (scannedData) => {
    setSendMoneyRecipient(scannedData);
  };

  // Handle rewards claimed
  const handleRewardClaimed = (amount) => {
    currentUser.rewardsEarned += amount;
    const cashbackTxn = {
      id: `txn-${Date.now()}`,
      recipientName: "Google Pay Cashback",
      recipientHandle: "rewards@googlepay",
      category: "Rewards",
      amount: amount,
      type: "credit",
      status: "completed",
      date: "Nov 3, 2026",
      time: "Just now",
      timestamp: new Date().toISOString(),
      monthGroup: "November 2026",
      upiRefId: `430${Math.floor(100000000 + Math.random() * 900000000)}`,
      googleTxnId: `CICAgK${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
      paymentMethod: "Credited to HDFC Bank •••• 4092",
      note: "Scratch card reward won! 🎉",
      avatarBg: "bg-amber-500",
      initials: "🎁",
      isMerchant: true
    };
    setTransactions(prev => [cashbackTxn, ...prev]);
  };

  const isDarkScreen = false; // Consistent light theme across all screens to match Google Pay

  return (
    <PhoneFrame
      isDeviceMode={isDeviceMode}
      setIsDeviceMode={setIsDeviceMode}
      currentScreen={currentScreen}
      onSwitchScreen={setCurrentScreen}
      isDarkScreen={isDarkScreen}
    >
      {/* Real Screen Navigation: Home Screen vs Transaction History Screen */}
      {currentScreen === 'home' ? (
        <HomeScreen
          onNavigateToHistory={() => {
            setCurrentScreen('history');
          }}
          onOpenScanQR={() => setIsScanOpen(true)}
          onOpenSendMoney={(recipient) => setSendMoneyRecipient(recipient)}
          onOpenCheckBalance={() => setIsCheckBalanceOpen(true)}
          onOpenScratchCard={() => setIsScratchCardOpen(true)}
          onOpenBrandGuidelines={() => setIsGuidelinesOpen(true)}
        />
      ) : (
        <TransactionHistoryScreen
          transactions={transactions}
          viewMode={historyViewMode}
          onViewModeChange={setHistoryViewMode}
          onBack={() => setCurrentScreen('home')}
          onSelectTransaction={(txn) => setSelectedTransaction(txn)}
          onPaymentComplete={handlePaymentComplete}
        />
      )}

      {/* MODAL 1: Authentic Google Pay Payment Details Sheet */}
      {selectedTransaction && (
        <TransactionDetailModal
          transaction={selectedTransaction}
          onClose={() => setSelectedTransaction(null)}
          onPayAgain={handlePayAgain}
        />
      )}

      {/* MODAL 2: Interactive Camera QR Scanner */}
      {isScanOpen && (
        <ScanQRModal
          onClose={() => setIsScanOpen(false)}
          onScanSuccess={handleScanSuccess}
        />
      )}

      {/* MODAL 3: Send Money with Authentic UPI PIN */}
      {sendMoneyRecipient && (
        <SendMoneyModal
          recipient={sendMoneyRecipient}
          onClose={() => setSendMoneyRecipient(null)}
          onPaymentComplete={handlePaymentComplete}
        />
      )}

      {/* MODAL 4: Check Bank Balance with PIN */}
      {isCheckBalanceOpen && (
        <CheckBalanceModal
          onClose={() => setIsCheckBalanceOpen(false)}
        />
      )}

      {/* MODAL 5: Scratch Card Cashback */}
      {isScratchCardOpen && (
        <ScratchCardModal
          onClose={() => setIsScratchCardOpen(false)}
          onRewardClaimed={handleRewardClaimed}
        />
      )}

      {/* MODAL 6: Brand Guidelines Inspector */}
      <BrandGuidelinesDrawer
        isOpen={isGuidelinesOpen}
        onClose={() => setIsGuidelinesOpen(false)}
      />
    </PhoneFrame>
  );
}

export default App;
