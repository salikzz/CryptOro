import React, { ReactNode, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (password: string) => void;
  title: string;
  children: ReactNode;
  isLoading: boolean;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, onClose, onConfirm, title, children, isLoading }) => {
  const { t } = useLanguage();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleConfirmClick = () => {
    if (!password) {
      setError(t('passwordRequiredError'));
      return;
    }
    setError('');
    onConfirm(password);
  };
  
  const handleClose = () => {
    setPassword('');
    setError('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4" onClick={handleClose}>
      <div 
        className="bg-gray-800 border border-gray-700 rounded-xl shadow-lg w-full max-w-md mx-auto text-white transform transition-all"
        onClick={e => e.stopPropagation()}
      >
        <div className="p-6">
          <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
          <div className="text-sm text-gray-300 space-y-4">
            {children}
             <div>
                <label htmlFor="confirm-password-modal" className="block text-sm font-medium text-gray-300 mb-1">
                  {t('passwordToConfirm')}
                </label>
                <input
                  id="confirm-password-modal"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="********"
                  required
                />
                {error && <p className="text-sm text-red-400 mt-2">{error}</p>}
            </div>
          </div>
        </div>
        <div className="bg-gray-700/50 px-6 py-4 flex justify-end gap-3 rounded-b-xl">
          <button
            onClick={handleClose}
            disabled={isLoading}
            className="px-4 py-2 text-sm font-semibold text-gray-300 bg-gray-600 rounded-lg hover:bg-gray-500 transition disabled:opacity-50"
          >
            {t('cancel')}
          </button>
          <button
            onClick={handleConfirmClick}
            disabled={isLoading || !password}
            className="px-4 py-2 text-sm font-bold text-gray-900 bg-amber-500 rounded-lg hover:bg-amber-400 transition disabled:bg-amber-500/50 disabled:cursor-wait"
          >
            {isLoading ? t('sending') : t('confirm')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmationModal;