import { useState, useEffect, useCallback } from 'react';
import { fetchCoinHistory } from '../services/api';
import type { PriceDataPoint } from '../types/financial';

export const useCoinHistory = (coinId: string, days: number = 7) => {
  const [history, setHistory] = useState<{ date: string; price: number }[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const loadHistory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const rawData: PriceDataPoint[] = await fetchCoinHistory(coinId, days);
      
      // Format data for Recharts: transform timestamp to readable date string
      const formattedData = rawData.map(([timestamp, price]) => {
        const date = new Date(timestamp);
        return {
          date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          price: parseFloat(price.toFixed(2)),
        };
      });

      setHistory(formattedData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load chart data');
    } finally {
      setLoading(false);
    }
  }, [coinId, days]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  return { history, loading, error };
};