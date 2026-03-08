
import React from 'react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell
} from 'recharts';
import { Activity, Moon, Droplets, Zap, TrendingUp, ChevronRight } from 'lucide-react';

const sleepData = [
  { day: 'Mon', hours: 7.5 },
  { day: 'Tue', hours: 6.2 },
  { day: 'Wed', hours: 8.0 },
  { day: 'Thu', hours: 7.1 },
  { day: 'Fri', hours: 6.8 },
  { day: 'Sat', hours: 9.2 },
  { day: 'Sun', hours: 8.5 },
];

const heartRateData = [
  { time: '00:00', bpm: 62 },
  { time: '04:00', bpm: 58 },
  { time: '08:00', bpm: 72 },
  { time: '12:00', bpm: 85 },
  { time: '16:00', bpm: 78 },
  { time: '20:00', bpm: 68 },
  { time: '23:59', bpm: 64 },
];

export const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Health Overview</h2>
          <p className="text-slate-500 mt-1">Last synced: 2 minutes ago</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg font-medium text-sm hover:bg-slate-50 transition-colors shadow-sm">
            Download Report
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium text-sm hover:bg-blue-700 transition-all shadow-md shadow-blue-100">
            Sync Device
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          icon={<Activity className="text-rose-600" />} 
          label="Activity" 
          value="12,482" 
          unit="steps" 
          change="+12%" 
          positive={true}
          color="rose"
        />
        <StatCard 
          icon={<Moon className="text-indigo-600" />} 
          label="Sleep" 
          value="7h 45m" 
          unit="avg" 
          change="-2%" 
          positive={false}
          color="indigo"
        />
        <StatCard 
          icon={<Droplets className="text-blue-600" />} 
          label="Hydration" 
          value="2.4" 
          unit="Liters" 
          change="+0.5L" 
          positive={true}
          color="blue"
        />
        <StatCard 
          icon={<Zap className="text-amber-600" />} 
          label="Stress Level" 
          value="Low" 
          unit="Normal" 
          change="Stable" 
          positive={true}
          color="amber"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Heart Rate Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Heart Rate</h3>
            <span className="text-sm text-rose-600 bg-rose-50 px-2 py-1 rounded font-medium">Live</span>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={heartRateData}>
                <defs>
                  <linearGradient id="colorBpm" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="bpm" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorBpm)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sleep Analysis Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-slate-800">Sleep Analysis</h3>
            <select className="bg-slate-50 border-none text-sm text-slate-600 rounded-lg px-2 py-1 outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sleepData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="hours" radius={[6, 6, 0, 0]}>
                  {sleepData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.hours >= 7 ? '#6366f1' : '#c7d2fe'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-8 text-white shadow-xl shadow-blue-200">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0">
            <Zap className="w-8 h-8 text-yellow-300" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-xl font-bold">AI Health Insight</h3>
            <p className="text-blue-100 mt-1 max-w-2xl">
              Based on your sleep pattern and activity levels, your recovery score is excellent (92/100). 
              Consider a high-intensity workout today to capitalize on your peak energy levels.
            </p>
          </div>
          <button className="flex items-center gap-2 bg-white text-blue-700 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-colors shrink-0 group">
            View Workout
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
  change: string;
  positive: boolean;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, label, value, unit, change, positive, color }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
      <div className="flex items-center justify-between mb-4">
        <div className={`w-10 h-10 bg-${color}-50 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
          {icon}
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold ${positive ? 'text-emerald-600' : 'text-rose-600'}`}>
          <TrendingUp className={`w-3 h-3 ${!positive && 'rotate-180'}`} />
          {change}
        </div>
      </div>
      <p className="text-slate-500 text-sm font-medium">{label}</p>
      <div className="flex items-baseline gap-1 mt-1">
        <span className="text-2xl font-bold text-slate-900">{value}</span>
        <span className="text-slate-400 text-xs font-medium uppercase tracking-wider">{unit}</span>
      </div>
    </div>
  );
};
