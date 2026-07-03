/**
 * Represents the market data structure for a single cryptocurrency
 * retrieved from the CoinGecko API.
 */
export interface CoinMarketData {
    id: string;
    name: string;
    symbol: string;
    image: string;
    current_price: number;
    price_change_percentage_24h: number;
    market_cap: number;
    total_volume: number;
  }
  
  /**
   * Represents a single price data point for historical charts.
   * Format: [timestamp_ms, price_usd]
   */
  export type PriceDataPoint = [number, number];
  
  /**
   * Structure for the historical price data response used in charts.
   */
  export interface CoinHistoryData {
    prices: PriceDataPoint[];
  }
  
  /**
   * Strict state management interface for the Dashboard UI.
   * Handles loading, error, and successful data states.
   */
  export interface DashboardState {
    data: CoinMarketData[] | null;
    loading: boolean;
    error: string | null;
  }