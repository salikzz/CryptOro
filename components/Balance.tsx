import React from 'react';
import { GoldBarIcon } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface BalanceProps {
  balance: number;
  userEmail: string;
}

const Balance: React.FC<BalanceProps> = ({ balance, userEmail }) => {
  const { t } = useLanguage();
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg">
        <h3 className="text-sm font-medium text-gray-400">{t('totalBalance')}</h3>
        <p className="text-xs text-gray-500 truncate mb-4" title={userEmail}>{userEmail}</p>
        <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full">
                <GoldBarIcon className="w-6 h-6 text-white" />
            </div>
            <div>
                <p className="text-3xl font-bold tracking-tight text-white">
                    {balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
                <p className="text-amber-400 font-semibold">ORO</p>
            </div>
        </div>
    </div>
  );
};

export default Balance;