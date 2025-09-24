import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { GoldBarIcon } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface GiftBonusProps {
  claimBonus: (code: string) => Promise<void>;
  showNotification: (message: string, type: 'success' | 'error') => void;
}

const GiftBonus: React.FC<GiftBonusProps> = ({ claimBonus, showNotification }) => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || !code || user?.bonusClaimed) return;

    setIsLoading(true);
    try {
      await claimBonus(code);
      showNotification(t('notificationBonusSuccess'), 'success');
      setCode('');
    } catch (error: any) {
      showNotification(t(error.message) || t('notificationBonusError'), 'error');
    } finally {
      setIsLoading(false);
    }
  };

  if (user?.bonusClaimed) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg">
        <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-green-400 to-green-600 rounded-full">
                <GoldBarIcon className="w-6 h-6 text-white" />
            </div>
            <div>
                <h3 className="text-lg font-semibold text-white">{t('bonusClaimedTitle')}</h3>
                <p className="text-sm text-gray-400">{t('bonusClaimedDesc')}</p>
            </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg">
      <h3 className="text-lg font-semibold text-white mb-2">{t('giftBonusTitle')}</h3>
      <p className="text-sm text-gray-400 mb-4">
        {t('giftBonusDesc')}
      </p>
      <form onSubmit={handleClaim} className="space-y-4">
        <div>
          <label htmlFor="bonus-code" className="sr-only">{t('bonusCodeLabel')}</label>
          <input
            type="text"
            id="bonus-code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
            placeholder={t('bonusCodePlaceholder')}
            required
          />
        </div>
        <button
          type="submit"
          disabled={isLoading || !code}
          className="w-full bg-amber-500 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-amber-500 transition duration-200 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed"
        >
          {isLoading ? t('claiming') : t('claimBonus')}
        </button>
      </form>
    </div>
  );
};

export default GiftBonus;