import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Header from './Header';
import Balance from './Balance';
import GoldPriceTicker from './GoldPriceTicker';
import GoldPriceChart from './GoldPriceChart';
import TransactionForm from './TransactionForm';
import TransactionHistory from './TransactionHistory';
import UserStats from './UserStats';
import GiftBonus from './GiftBonus';
import Notifications from './Notifications';
import LanguageSwitcher from './LanguageSwitcher';
import { useGoldPrice } from '../hooks/useGoldPrice';
import { useLanguage } from '../contexts/LanguageContext';
import type { Notification } from './Notifications';

const Dashboard: React.FC = () => {
  const { user, handleTransaction, claimBonus } = useAuth();
  const { t } = useLanguage();
  const {
    data,
    timeframe,
    setTimeframe,
    currentPrice,
    priceChange,
    high24h,
    low24h,
    volume24h,
    loading: priceLoading,
  } = useGoldPrice();
  
  const [notification, setNotification] = useState<Notification | null>(null);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ id: Date.now(), message, type });
  };

  const clearNotification = () => {
    setNotification(null);
  };

  const handleTransactionWithNotification = async (
    ...args: Parameters<typeof handleTransaction>
  ) => {
    try {
      await handleTransaction(...args);
      showNotification(t('notificationSuccess'), 'success');
    } catch (error: any) {
      showNotification(t(error.message) || t('notificationErrorGeneral'), 'error');
      // Re-throw to let form know about the error
      throw error;
    }
  };

  if (!user) {
    return null; // Should not happen if App routing is correct, but good practice
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans">
      <Notifications notification={notification} onClear={clearNotification} />
      <Header />
      <main className="p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          
          {/* Main Column */}
          <div className="lg:col-span-2 xl:col-span-3 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               <Balance balance={user.balance} userEmail={user.email} />
               <UserStats />
               <GoldPriceTicker
                currentPrice={currentPrice}
                priceChange={priceChange}
                high24h={high24h}
                low24h={low24h}
                volume24h={volume24h}
                is24hView={timeframe === 'day'}
                loading={priceLoading}
              />
            </div>
            <GoldPriceChart data={data} activeTimeframe={timeframe} setTimeframe={setTimeframe} />
            <TransactionHistory transactions={user.transactions} currentUserId={user.id} />
          </div>

          {/* Side Column */}
          <div className="lg:col-span-1 xl:col-span-1 space-y-6">
            <TransactionForm balance={user.balance} handleTransaction={handleTransactionWithNotification} />
            <GiftBonus claimBonus={claimBonus} showNotification={showNotification} />
            <LanguageSwitcher />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;