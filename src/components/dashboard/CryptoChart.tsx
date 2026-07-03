import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import { useCoinHistory } from '../../hooks/useCoinHistory';
import { TrendingUp } from 'lucide-react';

interface CryptoChartProps {
  coinId: string;
  coinName: string;
}

export const CryptoChart = ({ coinId, coinName }: CryptoChartProps) => {
  const { history, loading, error } = useCoinHistory(coinId, 7);

  if (loading) {
    return (
      <div className="h-[350px] w-full bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center">
        <div className="animate-pulse text-slate-500 text-sm">Loading chart analytics...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-[350px] w-full bg-slate-900 border border-slate-800 rounded-xl flex items-center justify-center p-4">
        <div className="text-red-400 text-sm text-center">Could not load chart: {error}</div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl shadow-black/20">
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Market Performance</span>
          <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            {coinName} <span className="text-xs font-normal text-slate-400">(Last 7 Days)</span>
          </h3>
        </div>
        <div className="flex items-center gap-1.5 text-xs bg-emerald-500/10 text-emerald-400 font-semibold px-2.5 py-1 rounded-lg">
          <TrendingUp size={14} />
          Live Analytics
        </div>
      </div>

      {/* Recharts Container */}
      <div className="h-[280px] w-full font-mono text-xs">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={history || []} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              {/* Elegant glow effect gradient under the line */}
              <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="date" 
              stroke="#64748b" 
              tickLine={false} 
              axisLine={false}
              dy={10}
            />
            <YAxis 
              stroke="#64748b" 
              tickLine={false} 
              axisLine={false}
              domain={['auto', 'auto']}
              tickFormatter={(value) => `$${value.toLocaleString()}`}
            />
            <Tooltip
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '0.75rem' }}
              labelStyle={{ color: '#94a3b8', fontWeight: 'bold' }}
              itemStyle={{ color: '#10b981' }}
              formatter={(value: any) => [`$${Number(value).toLocaleString()}`, 'Price']}
            />
            <Area 
              type="monotone" 
              dataKey="price" 
              stroke="#10b981" 
              strokeWidth={2} 
              fillOpacity={1} 
              fill="url(#chartGradient)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};