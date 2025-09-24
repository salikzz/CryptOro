import React, { useState, useEffect } from 'react';
import { ArrowUpIcon, ArrowDownIcon } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

const UserStats: React.FC = () => {
    const { t } = useLanguage();
    const [totalUsers, setTotalUsers] = useState(18_493_204);
    const [userChange, setUserChange] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            const change = Math.floor(Math.random() * 2000) - 1000;
            setTotalUsers(prev => prev + change);
            setUserChange(change);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg">
      <h3 className="text-lg font-semibold text-white mb-4">{t('continentActivity')}</h3>
       <div className="pt-4 border-t border-gray-700">
            <p className="text-sm text-gray-400">{t('totalUsersContinent')}</p>
            <div className="flex items-center justify-between">
                <p className="text-2xl font-bold text-white">{totalUsers.toLocaleString()}</p>
                <div className={`flex items-center text-sm font-semibold ${userChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {userChange >= 0 ? <ArrowUpIcon className="w-4 h-4" /> : <ArrowDownIcon className="w-4 h-4" />}
                    <span>{Math.abs(userChange).toLocaleString()}</span>
                </div>
            </div>
        </div>
    </div>
  );
};

export default UserStats;