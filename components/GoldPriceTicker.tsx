import React from 'react';
import { ArrowUpIcon, ArrowDownIcon } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface GoldPriceTickerProps {
  currentPrice: number;
  priceChange: {
    value: number;
    percentage: number;
  };
  high24h: number;
  low24h: number;
  volume24h: number;
  is24hView: boolean;
  loading: boolean;
}

const GoldPriceTicker: React.FC<GoldPriceTickerProps> = ({ currentPrice, priceChange, high24h, low24h, volume24h, is24hView, loading }) => {
  const { t } = useLanguage();
  const isPositive = priceChange.value >= 0;

  const StatRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
    <div className="flex justify-between items-center text-gray-400">
      <span>{label}</span>
      <span className="font-medium text-white">{value}</span>
    </div>
  );

  if (loading) {
    return (
      <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg animate-pulse">
        <div className="h-4 bg-gray-700 rounded w-1/4 mb-4"></div>
        <div className="h-8 bg-gray-700 rounded w-1/2 mb-2"></div>
        <div className="h-4 bg-gray-700 rounded w-1/3 mb-4"></div>
        <div className="pt-4 border-t border-gray-700 space-y-3 mt-4">
            <div className="h-4 bg-gray-700 rounded w-full"></div>
            <div className="h-4 bg-gray-700 rounded w-full"></div>
            <div className="h-4 bg-gray-700 rounded w-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg">
      <h3 className="text-sm font-medium text-gray-400 mb-2">{t('goldPriceLabel')}</h3>
      <p className="text-3xl font-bold tracking-tight text-white">
        ${currentPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </p>
      <div className={`flex items-center text-sm mt-1 ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
        {isPositive ? <ArrowUpIcon className="w-4 h-4 mr-1" /> : <ArrowDownIcon className="w-4 h-4 mr-1" />}
        <span className="font-semibold">
          {priceChange.value.toFixed(2)} ({priceChange.percentage.toFixed(2)}%)
        </span>
        <span className="text-gray-400 ml-2">{t('lastHour')}</span>
      </div>

      {is24hView && (
        <div className="mt-4 pt-4 border-t border-gray-700 space-y-2 text-sm">
            <StatRow label={t('high24h')} value={`$${high24h.toFixed(2)}`} />
            <StatRow label={t('low24h')} value={`$${low24h.toFixed(2)}`} />
            <StatRow label={t('volume24h')} value={`$${(volume24h / 1_000_000).toFixed(2)}M`} />
        </div>
      )}
    </div>
  );
};

export default GoldPriceTicker;