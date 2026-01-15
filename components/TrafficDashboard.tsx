'use client';

import { useState, useEffect } from 'react';
import TrafficMap from './TrafficMap';
import { MapLocation } from '@/types/traffic';
import { Navigation2, Radio, Zap, TrendingUp } from 'lucide-react';

export default function TrafficDashboard() {
  const [center] = useState<MapLocation>({ lat: 18.5904, lng: 73.7359 }); // Hinjewadi Road, Pune (Main Road)
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  useEffect(() => {
    // Set initial time only on client side to avoid hydration mismatch
    setCurrentTime(new Date());
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-slate-950">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* Left Sidebar Panel */}
      <div className="absolute left-0 top-0 h-full w-80 z-20 p-6 flex flex-col gap-6">
        {/* Header Card */}
        <div className="bg-gradient-to-br from-cyan-500 via-teal-500 to-emerald-500 p-[2px] rounded-2xl shadow-2xl">
          <div className="bg-slate-900/95 backdrop-blur-xl rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-400 blur-lg animate-pulse" />
                <div className="relative p-3 bg-gradient-to-br from-cyan-400 to-emerald-400 rounded-xl">
                  <Navigation2 className="w-7 h-7 text-slate-900" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                  WIPRO CIRCLE
                </h1>
                <p className="text-xs text-cyan-300/60 font-medium tracking-wider">HINJEWADI, PUNE</p>
              </div>
            </div>
            
            {/* Live Indicator */}
            <div className="flex items-center gap-2 px-3 py-2 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
              <div className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </div>
              <span className="text-xs font-bold text-emerald-400 tracking-wider">LIVE</span>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="flex-1 space-y-4 overflow-y-auto scrollbar-hide">
          {/* Time Card */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-cyan-500/20 rounded-xl p-4 hover:border-cyan-500/40 transition-all">
            <div className="flex items-center gap-2 mb-2">
              <Radio className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-semibold text-cyan-400/80 uppercase tracking-wider">Current Time</span>
            </div>
            <p className="text-2xl font-black text-white font-mono" suppressHydrationWarning>
              {currentTime ? currentTime.toLocaleTimeString() : '--:--:--'}
            </p>
            <p className="text-xs text-gray-400 mt-1" suppressHydrationWarning>
              {currentTime ? currentTime.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'Loading...'}
            </p>
          </div>

          {/* Traffic Status */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-emerald-500/20 rounded-xl p-4 hover:border-emerald-500/40 transition-all">
            <div className="flex items-center gap-2 mb-3">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span className="text-xs font-semibold text-emerald-400/80 uppercase tracking-wider">System Status</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-xs text-gray-400">Network</span>
                <span className="text-xs font-bold text-emerald-400">ACTIVE</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5">
                <div className="bg-gradient-to-r from-cyan-500 to-emerald-500 h-1.5 rounded-full" style={{ width: '87%' }}></div>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500">Uptime</span>
                <span className="text-gray-300 font-mono">99.7%</span>
              </div>
            </div>
          </div>

          {/* Traffic Legend */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-rose-500/20 rounded-xl p-4 hover:border-rose-500/40 transition-all">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-4 h-4 rounded-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500"></div>
              <span className="text-xs font-semibold text-rose-400/80 uppercase tracking-wider">Traffic Legend</span>
            </div>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <div className="w-8 h-1.5 bg-green-500 rounded-full shadow-lg shadow-green-500/50"></div>
                <span className="text-xs text-gray-300">Normal Flow</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-1.5 bg-yellow-500 rounded-full shadow-lg shadow-yellow-500/50"></div>
                <span className="text-xs text-gray-300">Moderate</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-1.5 bg-orange-500 rounded-full shadow-lg shadow-orange-500/50"></div>
                <span className="text-xs text-gray-300">Slow Traffic</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-1.5 bg-red-600 rounded-full shadow-lg shadow-red-600/50"></div>
                <span className="text-xs text-gray-300">Heavy Congestion</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-2 bg-red-900 rounded-full shadow-lg shadow-red-900/50 border border-red-500"></div>
                <span className="text-xs text-red-400 font-bold">⚠️ Severe Jam</span>
              </div>
            </div>
          </div>

          {/* Quick Info */}
          <div className="bg-slate-900/60 backdrop-blur-xl border border-teal-500/20 rounded-xl p-4 hover:border-teal-500/40 transition-all">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-teal-400" />
              <span className="text-xs font-semibold text-teal-400/80 uppercase tracking-wider">Road Info</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-400">Location</span>
                <span className="text-white font-bold">Hinjewadi</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Area</span>
                <span className="text-white font-bold">Wipro Circle</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">View</span>
                <span className="text-white font-bold">Traffic Layer</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Branding */}
        <div className="bg-slate-900/40 backdrop-blur-xl border border-gray-700/30 rounded-xl p-3">
          <p className="text-[10px] text-gray-500 text-center font-medium tracking-widest">
            POWERED BY GOOGLE MAPS API
          </p>
        </div>
      </div>

      {/* Map Container with margin for sidebar */}
      <div className="absolute left-80 right-0 top-0 bottom-0 h-full">
        <TrafficMap center={center} zoom={15} />
      </div>
    </div>
  );
}
