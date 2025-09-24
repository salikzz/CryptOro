import { useState, useEffect, useCallback } from 'react';

export type Timeframe = 'day' | 'week' | 'month';

export interface PricePoint {
  time: number; // as timestamp
  price: number;
}

const FALLBACK_BASE_PRICE = 2350; // A realistic base price for gold per ounce in case API fails

const generateMockPriceData = (timeframe: Timeframe, basePrice: number): PricePoint[] => {
  const now = Date.now();
  const data: PricePoint[] = [];
  let points = 0;
  let interval = 0;

  switch (timeframe) {
    case 'day':
      points = 24; // Hourly data for 24 hours
      interval = 3600 * 1000;
      break;
    case 'week':
      points = 7 * 24; // Give more granularity for week view
      interval = 3600 * 1000;
      break;
    case 'month':
      points = 30 * 24; // Give more granularity for month view
      interval = 3600 * 1000;
      break;
  }

  let lastPrice = basePrice;
  for (let i = points; i > 0; i--) {
    const time = now - i * interval;
    const volatility = (Math.random() - 0.49) * (lastPrice * 0.015);
    const trend = (points - i) / points * (Math.random() * 5 - 2);
    const price = lastPrice + volatility + trend;
    data.push({ time, price });
    lastPrice = price;
  }
  // Ensure the last point is exactly the base price
  if (data.length > 0) {
      data[data.length -1].price = basePrice;
  } else {
      data.push({ time: now, price: basePrice });
  }


  return data;
};


export const useGoldPrice = () => {
  const [timeframe, setTimeframe] = useState<Timeframe>('day');
  const [data, setData] = useState<PricePoint[]>([]);
  const [currentPrice, setCurrentPrice] = useState<number>(0);
  const [priceChange, setPriceChange] = useState<{ value: number; percentage: number }>({ value: 0, percentage: 0 });
  const [high24h, setHigh24h] = useState<number>(0);
  const [low24h, setLow24h] = useState<number>(0);
  const [volume24h, setVolume24h] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  const fetchData = useCallback(async (tf: Timeframe) => {
    setLoading(true);
    let basePrice = FALLBACK_BASE_PRICE;

    try {
      const apiKey = process.env.API_KEY;
      if (!apiKey) {
          console.warn("API key for metals-api is not set. Using fallback data.");
          throw new Error("API key not found");
      }
      
      const response = await fetch(`https://metals-api.com/api/latest?access_key=${apiKey}&base=USD&symbols=XAU`);
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      
      const apiData = await response.json();
      
      if (apiData.success && apiData.rates && apiData.rates.XAU) {
        // The API returns the price of 1 USD in ounces of gold. We need the inverse.
        basePrice = 1 / apiData.rates.XAU;
      } else {
        throw new Error('Invalid data from Metals API');
      }
    } catch (error) {
      console.error("Failed to fetch real gold price, using fallback data:", error);
      // basePrice is already set to FALLBACK_BASE_PRICE
    } finally {
        const newData = generateMockPriceData(tf, basePrice);
        setData(newData);
        if (newData.length > 1) {
            const latestPrice = newData[newData.length - 1].price;
            const previousPrice = newData[newData.length - 2].price;
            const changeValue = latestPrice - previousPrice;
            const changePercentage = previousPrice !== 0 ? (changeValue / previousPrice) * 100 : 0;
            setCurrentPrice(latestPrice);
            setPriceChange({ value: changeValue, percentage: changePercentage });

            const last24hData = newData.slice(-24);
            const dayPrices = last24hData.map(p => p.price);
            setHigh24h(Math.max(...dayPrices));
            setLow24h(Math.min(...dayPrices));
            setVolume24h(Math.random() * 50000000 + 25000000); // Simulate volume
        } else if (newData.length === 1) {
            setCurrentPrice(newData[0].price);
            setPriceChange({ value: 0, percentage: 0 });
        }
        setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData(timeframe);
  }, [timeframe, fetchData]);

  return {
    data,
    timeframe,
    setTimeframe,
    currentPrice,
    priceChange,
    high24h,
    low24h,
    volume24h,
    loading,
  };
};