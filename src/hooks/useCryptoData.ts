import { useState, useEffect, useCallback } from 'react';
import { fetchTopCoins } from '../services/api';
import type { CoinMarketData } from '../types/financial';

export const useCryptoData = (currency: string = 'usd') => {
  const [data, setData] = useState<CoinMarketData[] | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // We wrap the fetch logic in useCallback to avoid unnecessary re-renders
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const marketData = await fetchTopCoins(currency);
      setData(marketData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load financial data');
    } finally {
      setLoading(false);
    }
  }, [currency]);

  // Trigger the fetch when the component mounts or currency changes
  useEffect(() => {
    loadData();
  }, [loadData]);

  // We expose loadData as 'refetch' so the UI can have a "Refresh" button
  return { data, loading, error, refetch: loadData };
};