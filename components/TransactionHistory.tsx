import React from 'react';
import type { Transaction } from '../types';
import { SendIcon, ReceiveIcon } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface TransactionHistoryProps {
  transactions: Transaction[];
  currentUserId: string;
}

const TransactionHistory: React.FC<TransactionHistoryProps> = ({ transactions, currentUserId }) => {
  const { t } = useLanguage();
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg">
      <h3 className="text-lg font-semibold text-white mb-4">{t('transactionHistory')}</h3>
      <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
        {transactions.length > 0 ? (
          transactions.map(tx => {
            const isSent = tx.fromId === currentUserId;
            const otherPartyEmail = isSent ? tx.toEmail : tx.fromEmail;
            
            return (
              <div key={tx.id} className="flex items-center justify-between p-3 bg-gray-700/50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-full ${isSent ? 'bg-red-500/20' : 'bg-green-500/20'}`}>
                    {isSent ? <SendIcon className="w-5 h-5 text-red-400" /> : <ReceiveIcon className="w-5 h-5 text-green-400" />}
                  </div>
                  <div>
                    <p className="font-semibold text-white">{isSent ? t('sent') : t('received')}</p>
                    <p className="text-sm text-gray-400">{isSent ? t('toLabel') : t('fromLabel')}: {otherPartyEmail}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${isSent ? 'text-red-400' : 'text-green-400'}`}>
                    {isSent ? '-' : '+'}{tx.amount.toFixed(2)} ORO
                  </p>
                  <p className="text-xs text-gray-500">
                    {tx.timestamp.toLocaleDateString()} {tx.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-center text-gray-500 py-8">{t('noTransactions')}</p>
        )}
      </div>
    </div>
  );
};

export default TransactionHistory;