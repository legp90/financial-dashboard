import { useState } from 'react';
import { useCryptoData } from './hooks/useCryptoData';
import { CryptoChart } from './components/dashboard/CryptoChart';
import { RefreshCw, TrendingUp, TrendingDown, DollarSign, Search } from 'lucide-react';

function App() {
  // 1. Hooks and core states
  const { data: coins, loading, error, refetch } = useCryptoData('usd');
  const [selectedCoin, setSelectedCoin] = useState({ id: 'bitcoin', name: 'Bitcoin' });
  const [searchQuery, setSearchQuery] = useState('');

  // 2. CONTROL DE ESTADO: Loading state UI
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-100">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-emerald-500 mb-4"></div>
        <p className="text-lg font-medium text-slate-400 animate-pulse">Loading market data...</p>
      </div>
    );
  }

  // 3. CONTROL DE ESTADO: Error handling UI
  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center text-slate-100 p-4">
        <div className="bg-red-500/10 border border-red-500/30 p-6 rounded-xl max-w-md text-center">
          <h2 className="text-xl font-bold text-red-400 mb-2">Connection Error</h2>
          <p className="text-slate-400 mb-6">{error}</p>
          <button
            onClick={refetch}
            className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 px-6 rounded-lg transition-colors"
          >
            <RefreshCw size={18} />
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Filter assets based on search query (by Name or Symbol)
  const filteredCoins = coins?.filter((coin) =>
    coin.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    coin.symbol.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    // CORRECCIÓN 1: Agregamos 'overflow-x-hidden' y 'w-full' para asegurar contención absoluta
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 font-sans overflow-x-hidden">
      
      {/* Top Navbar */}
      <header className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-500/10 p-2 rounded-lg border border-emerald-500/20">
              <DollarSign className="text-emerald-400" size={24} />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">
              FinTrack <span className="text-emerald-400 text-sm font-semibold">Live</span>
            </h1>
          </div>
          
          <button
            onClick={refetch}
            // CORRECCIÓN 2: Ajustamos el padding horizontal (px-3 en móvil, px-4 en escritorio)
            className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-medium py-2 px-3 sm:px-4 rounded-lg transition-all border border-slate-700"
          >
            <RefreshCw size={16} />
            {/* CORRECCIÓN 3: Texto responsivo inteligente para ahorrar valioso espacio en móviles */}
            <span className="hidden sm:inline">Refresh Data</span>
            <span className="sm:hidden">Refresh</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-bold tracking-tight">Market Overview</h2>
          <p className="text-slate-400 text-sm">Real-time cryptocurrency insights and historical trends.</p>
        </div>

        {/* Dynamic Analytics Chart Component */}
        <div className="mb-10 w-full overflow-hidden">
          <CryptoChart coinId={selectedCoin.id} coinName={selectedCoin.name} />
        </div>

        {/* Section Heading & SEARCH BAR FILTER */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-300">Top Cryptocurrencies</h3>
            <p className="text-xs text-slate-500">Select any asset to dynamically update the analytical chart performance.</p>
          </div>

          {/* Clean, Styled Search Input Box */}
          <div className="relative w-full md:w-80">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-500">
              <Search size={18} />
            </div>
            <input
              type="text"
              placeholder="Search by name or symbol..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-200 placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
          </div>
        </div>

        {/* Empty Search State UI */}
        {filteredCoins && filteredCoins.length === 0 && (
          <div className="text-center py-12 border border-dashed border-slate-800 rounded-xl bg-slate-900/20">
            <p className="text-slate-400 text-sm">No assets match your search criteria: "{searchQuery}"</p>
          </div>
        )}

        {/* Crypto Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCoins?.map((coin) => {
            const isPositive = coin.price_change_percentage_24h >= 0;
            const isSelected = coin.id === selectedCoin.id;

            return (
              <div 
                key={coin.id} 
                onClick={() => setSelectedCoin({ id: coin.id, name: coin.name })}
                className={`bg-slate-900 border rounded-xl p-6 transition-all duration-300 shadow-xl shadow-black/20 group hover:-translate-y-1 cursor-pointer ${
                  isSelected ? 'border-emerald-500 shadow-emerald-500/5' : 'border-slate-800 hover:border-slate-700/80'
                }`}
              >
                {/* Coin Info Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <img src={coin.image} alt={coin.name} className="w-8 h-8 rounded-full" />
                    <div>
                      <h3 className={`font-bold transition-colors ${isSelected ? 'text-emerald-400' : 'text-slate-100 group-hover:text-emerald-400'}`}>
                        {coin.name}
                      </h3>
                      <span className="text-xs text-slate-500 uppercase font-mono">{coin.symbol}</span>
                    </div>
                  </div>
                  
                  {/* Price Change Percentage badge */}
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${
                    isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                  }`}>
                    {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
                    {coin.price_change_percentage_24h.toFixed(2)}%
                  </span>
                </div>

                {/* Current Price */}
                <div className="mt-4">
                  <span className="text-xs text-slate-500 block">Current Price</span>
                  <span className="text-2xl font-bold tracking-tight font-mono text-slate-100">
                    ${coin.current_price.toLocaleString()}
                  </span>
                </div>

                {/* Sub-Market Metrics */}
                <div className="mt-4 pt-4 border-t border-slate-800/60 grid grid-cols-2 gap-4 text-xs">
                  <div>
                    <span className="text-slate-500 block">Market Cap</span>
                    <span className="font-medium text-slate-300">${(coin.market_cap / 1e9).toFixed(2)}B</span>
                  </div>
                  <div>
                    <span className="text-slate-500 block">Volume (24h)</span>
                    <span className="font-medium text-slate-300">${(coin.total_volume / 1e9).toFixed(2)}B</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default App;