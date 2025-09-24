import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">{t('languageSelectorTitle')}</h3>
        <div className="flex items-center gap-2">
            <button 
                onClick={() => setLanguage('es')}
                className={`px-3 py-1 text-sm font-bold rounded-md transition-colors ${language === 'es' ? 'bg-amber-500 text-gray-900' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
            >
                ES
            </button>
            <button 
                onClick={() => setLanguage('en')}
                className={`px-3 py-1 text-sm font-bold rounded-md transition-colors ${language === 'en' ? 'bg-amber-500 text-gray-900' : 'bg-gray-700 text-gray-300 hover:bg-gray-600'}`}
            >
                EN
            </button>
        </div>
      </div>
    </div>
  );
};

export default LanguageSwitcher;