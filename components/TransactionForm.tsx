import React, { useState } from 'react';
import { SendIcon } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';
import ConfirmationModal from './ConfirmationModal';

interface TransactionFormProps {
  balance: number;
  handleTransaction: (recipientEmail: string, amount: number, password: string) => Promise<void>;
}

const TransactionForm: React.FC<TransactionFormProps> = ({ balance, handleTransaction }) => {
  const { t } = useLanguage();
  const [recipientEmail, setRecipientEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const validateForm = () => {
    setError('');
    const numericAmount = parseFloat(amount);
    if (!recipientEmail || !/^\S+@\S+\.\S+$/.test(recipientEmail)) {
      setError(t('invalidRecipient'));
      return false;
    }
    if (isNaN(numericAmount) || numericAmount <= 0) {
      setError(t('invalidAmountError'));
      return false;
    }
    if (numericAmount > balance) {
      setError(t('insufficientBalance'));
      return false;
    }
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsModalOpen(true);
    }
  };

  const handleConfirmTransaction = async (password: string) => {
    if (!password) {
        // This can be handled inside the modal as well, but as a safeguard.
        return;
    }
    setIsLoading(true);
    setError('');
    try {
      await handleTransaction(recipientEmail, parseFloat(amount), password);
      setRecipientEmail('');
      setAmount('');
      setIsModalOpen(false);
    } catch (err: any) {
      // The error message from the modal will be based on the context error key
      setIsModalOpen(false); // Close modal on error to show form error
      setError(t(err.message) || t('notificationErrorGeneral'));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-white mb-4">{t('sendOro')}</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="recipient-email" className="sr-only">{t('recipientEmail')}</label>
            <input
              type="email"
              id="recipient-email"
              value={recipientEmail}
              onChange={(e) => setRecipientEmail(e.target.value)}
              className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
              placeholder={t('recipientEmailPlaceholder')}
              required
            />
          </div>
          <div>
            <label htmlFor="amount" className="sr-only">{t('amount')}</label>
            <div className="relative">
                <input
                    type="number"
                    id="amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder={t('amountPlaceholder')}
                    step="0.01"
                    min="0.01"
                    required
                />
                <span className="absolute inset-y-0 right-0 pr-3 flex items-center text-sm text-amber-400 font-semibold">
                    ORO
                </span>
            </div>
          </div>
          
          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={isLoading || !recipientEmail || !amount}
            className="w-full flex items-center justify-center gap-2 bg-amber-500 text-gray-900 font-bold py-3 px-4 rounded-lg hover:bg-amber-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-amber-500 transition duration-200 disabled:bg-gray-600 disabled:text-gray-400 disabled:cursor-not-allowed"
          >
            <SendIcon className="w-5 h-5" />
            <span>{t('send')}</span>
          </button>
        </form>
      </div>

      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmTransaction}
        title={t('confirmTransaction')}
        isLoading={isLoading}
      >
        <div className="space-y-3">
            <p className="text-gray-400">{t('confirmTransactionDesc')}</p>
            <div className="space-y-3 bg-gray-700/50 p-4 rounded-lg">
              <div className="flex justify-between">
                <span className="text-gray-400">{t('to')}</span>
                <span className="font-medium text-white truncate">{recipientEmail}</span>
              </div>
              <div className="flex justify-between items-baseline">
                <span className="text-gray-400">{t('youAreSending')}</span>
                <span className="font-bold text-2xl text-amber-400">
                  {parseFloat(amount || '0').toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ORO
                </span>
              </div>
            </div>
        </div>
      </ConfirmationModal>
    </>
  );
};

export default TransactionForm;