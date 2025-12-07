import React from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { MOCK_HISTORY_DATA } from '../constants';

interface HistoryChartProps {
  fromCode: string;
  toCode: string;
}

const HistoryChart: React.FC<HistoryChartProps> = ({ fromCode, toCode }) => {
  // In a real app, we would fetch historical data here. 
  // For this demo, we use mock data but customize the display.
  
  // Create slightly randomized data based on the mock data to simulate different pairs
  const data = MOCK_HISTORY_DATA.map(d => ({
    ...d,
    // Add a random variance based on char codes to keep it consistent per pair but different between pairs
    rate: d.rate + (fromCode.charCodeAt(0) + toCode.charCodeAt(0)) % 10 * 0.01
  }));

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 mt-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-semibold text-slate-800">7 Day Trend ({fromCode} → {toCode})</h3>
        <div className="flex gap-2">
            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-md">+1.2%</span>
        </div>
      </div>
      
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
            <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#94a3b8', fontSize: 12}}
                dy={10}
            />
            <YAxis 
                hide={true} 
                domain={['dataMin - 0.05', 'dataMax + 0.05']} 
            />
            <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                cursor={{ stroke: '#cbd5e1', strokeWidth: 1 }}
            />
            <Area 
                type="monotone" 
                dataKey="rate" 
                stroke="#3b82f6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorRate)" 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default HistoryChart;
