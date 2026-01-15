'use client';

import { Activity, TrendingUp, AlertTriangle, MapPin } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: string;
  color: string;
}

function StatCard({ title, value, icon, trend, color }: StatCardProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 transition-all hover:shadow-xl">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          {icon}
        </div>
        {trend && (
          <span className="text-xs font-semibold text-green-600 dark:text-green-400 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            {trend}
          </span>
        )}
      </div>
      <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium mb-1">{title}</h3>
      <p className="text-2xl font-bold text-gray-900 dark:text-gray-100">{value}</p>
    </div>
  );
}

export default function TrafficStats() {
  // Mock data - replace with real data from your API
  const stats = {
    congestion: 42,
    avgSpeed: 35,
    incidents: 8,
    routes: 12,
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatCard
        title="Congestion Level"
        value={`${stats.congestion}%`}
        icon={<Activity className="w-6 h-6 text-blue-600" />}
        trend="+2.4%"
        color="bg-blue-100 dark:bg-blue-900/30"
      />
      <StatCard
        title="Avg Speed"
        value={`${stats.avgSpeed} mph`}
        icon={<TrendingUp className="w-6 h-6 text-green-600" />}
        trend="+5.2%"
        color="bg-green-100 dark:bg-green-900/30"
      />
      <StatCard
        title="Active Incidents"
        value={stats.incidents}
        icon={<AlertTriangle className="w-6 h-6 text-orange-600" />}
        color="bg-orange-100 dark:bg-orange-900/30"
      />
      <StatCard
        title="Monitored Routes"
        value={stats.routes}
        icon={<MapPin className="w-6 h-6 text-purple-600" />}
        color="bg-purple-100 dark:bg-purple-900/30"
      />
    </div>
  );
}
