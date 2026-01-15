'use client';

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function TrafficChart() {
  // Mock data - replace with real data from your API
  const data = [
    { time: '00:00', congestion: 15, speed: 55, vehicles: 120 },
    { time: '04:00', congestion: 8, speed: 60, vehicles: 80 },
    { time: '08:00', congestion: 65, speed: 25, vehicles: 450 },
    { time: '12:00', congestion: 45, speed: 35, vehicles: 350 },
    { time: '16:00', congestion: 78, speed: 20, vehicles: 520 },
    { time: '20:00', congestion: 38, speed: 40, vehicles: 280 },
    { time: '23:59', congestion: 22, speed: 48, vehicles: 180 },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
      <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-6">Traffic Trends (24h)</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200 dark:stroke-gray-700" />
          <XAxis 
            dataKey="time" 
            className="text-gray-600 dark:text-gray-400"
            tick={{ fill: 'currentColor' }}
          />
          <YAxis 
            className="text-gray-600 dark:text-gray-400"
            tick={{ fill: 'currentColor' }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.95)',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="congestion" 
            stroke="#3b82f6" 
            strokeWidth={2}
            name="Congestion %"
            dot={{ fill: '#3b82f6' }}
          />
          <Line 
            type="monotone" 
            dataKey="speed" 
            stroke="#10b981" 
            strokeWidth={2}
            name="Speed (mph)"
            dot={{ fill: '#10b981' }}
          />
          <Line 
            type="monotone" 
            dataKey="vehicles" 
            stroke="#f59e0b" 
            strokeWidth={2}
            name="Vehicles"
            dot={{ fill: '#f59e0b' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
