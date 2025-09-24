import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import type { Timeframe, PricePoint } from '../hooks/useGoldPrice';
import { useLanguage } from '../contexts/LanguageContext';

interface GoldPriceChartProps {
  data: PricePoint[];
  activeTimeframe: Timeframe;
  setTimeframe: (timeframe: Timeframe) => void;
}

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-900/80 backdrop-blur-sm border border-gray-700 p-3 rounded-lg shadow-lg">
        <p className="text-sm text-gray-400">{new Date(label).toLocaleString()}</p>
        <p className="font-bold text-amber-400">{`Price: $${payload[0].value.toFixed(2)}`}</p>
      </div>
    );
  }
  return null;
};

const GoldPriceChart: React.FC<GoldPriceChartProps> = ({ data, activeTimeframe, setTimeframe }) => {
    const { t } = useLanguage();
    const timeframes: Timeframe[] = ['day', 'week', 'month'];

    const formatXAxis = (tickItem: number) => {
        const date = new Date(tickItem);
        switch (activeTimeframe) {
            case 'day':
                return date.toLocaleTimeString('en-US', { hour: '2-digit', hour12: false });
            case 'week':
            case 'month':
                return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
            default:
                return '';
        }
    };
    
    return (
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-white">{t('goldPriceHistory')}</h3>
                <div className="flex items-center gap-1 bg-gray-700/50 p-1 rounded-lg">
                    {timeframes.map(tf => (
                        <button
                            key={tf}
                            onClick={() => setTimeframe(tf)}
                            className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-200 ${
                                activeTimeframe === tf 
                                ? 'bg-amber-500 text-gray-900' 
                                : 'text-gray-400 hover:bg-gray-600/50'
                            }`}
                        >
                            {tf === 'day' ? '24H' : tf === 'week' ? '1W' : '1M'}
                        </button>
                    ))}
                </div>
            </div>
            <div className="h-64">
                 <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={data}
                        margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
                    >
                        <defs>
                            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <XAxis 
                            dataKey="time" 
                            tickFormatter={formatXAxis} 
                            stroke="#6b7280"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                        />
                        <YAxis 
                            orientation="right" 
                            domain={['dataMin - 10', 'dataMax + 10']} 
                            stroke="#6b7280"
                            fontSize={12}
                            tickLine={false}
                            axisLine={false}
                            tickFormatter={(value) => `$${Number(value).toFixed(0)}`}
                        />
                        <CartesianGrid strokeDasharray="3 3" stroke="#4a5568" vertical={false} />
                        <Tooltip content={<CustomTooltip />} />
                        <Area 
                            type="monotone" 
                            dataKey="price" 
                            stroke="#f59e0b" 
                            strokeWidth={2}
                            fillOpacity={1} 
                            fill="url(#colorPrice)" 
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default GoldPriceChart;