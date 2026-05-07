import { Activity, Users, Calendar as CalendarIcon, FileText, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const stats = [
  { label: 'Total Interactions', value: '1,248', icon: Activity, change: '+12%', color: 'text-blue-600', bg: 'bg-blue-100' },
  { label: 'Active Doctors', value: '342', icon: Users, change: '+4%', color: 'text-indigo-600', bg: 'bg-indigo-100' },
  { label: 'Upcoming Appointments', value: '28', icon: CalendarIcon, change: '+18%', color: 'text-primary-600', bg: 'bg-primary-100' },
  { label: 'Brochures Shared', value: '891', icon: FileText, change: '+24%', color: 'text-emerald-600', bg: 'bg-emerald-100' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Welcome back. Here's what's happening today.</p>
        </div>
        <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-xl text-sm font-medium shadow-sm transition-colors flex items-center gap-2">
          <Activity className="w-4 h-4" />
          Log Interaction
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div className="flex items-center text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">
                {stat.change}
                <ArrowUpRight className="w-4 h-4 ml-0.5" />
              </div>
            </div>
            <h3 className="text-slate-500 text-sm font-medium">{stat.label}</h3>
            <p className="text-2xl font-bold text-slate-800 mt-1">{stat.value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-card p-6 min-h-[400px]">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Recent AI Summaries</h3>
          <div className="space-y-4">
            {[1,2,3].map(i => (
              <div key={i} className="p-4 rounded-xl border border-slate-100 bg-white/50 hover:bg-slate-50 transition-colors">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-slate-700">Dr. Emily Chen - Cardiology</h4>
                  <span className="text-xs text-slate-400">2 hours ago</span>
                </div>
                <p className="text-sm text-slate-600 line-clamp-2">
                  Discussed new hypertension protocols. Doctor showed interest in the latest clinical trials. AI suggested scheduling a follow-up next month to provide deeper literature on the topic.
                </p>
                <div className="mt-3 flex gap-2">
                  <span className="text-xs px-2 py-1 bg-primary-50 text-primary-700 rounded-md">Follow-up needed</span>
                  <span className="text-xs px-2 py-1 bg-indigo-50 text-indigo-700 rounded-md">Positive Sentiment</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="glass-card p-6">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Upcoming Appointments</h3>
          <div className="space-y-4">
            {[1,2,3,4].map(i => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex flex-col items-center justify-center w-12 h-12 rounded-xl bg-slate-100 text-slate-600 border border-slate-200 shrink-0">
                  <span className="text-xs font-bold uppercase">Oct</span>
                  <span className="text-lg font-bold leading-none">2{i}</span>
                </div>
                <div>
                  <h4 className="font-medium text-slate-800 text-sm">Dr. James Wilson</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Neurology Dept • 10:00 AM</p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full mt-6 py-2 border border-slate-200 rounded-xl text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
            View All Schedule
          </button>
        </div>
      </div>
    </div>
  );
}
