import { NavLink } from 'react-router-dom';
import { LayoutDashboard, MessageSquarePlus, Calendar, Users, FileText, Search, Activity } from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: MessageSquarePlus, label: 'AI Assistant', path: '/ai-assistant' },
  { icon: Calendar, label: 'Appointments', path: '/appointments' },
  { icon: Activity, label: 'Interactions', path: '/interactions' },
  { icon: FileText, label: 'Brochures', path: '/brochures' },
  { icon: Search, label: 'Doctor Search', path: '/doctors' },
];

export default function Sidebar() {
  return (
    <div className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col shadow-sm z-10">
      <div className="h-16 flex items-center px-6 border-b border-slate-100">
        <div className="flex items-center gap-2 text-primary-600">
          <Activity className="w-6 h-6" />
          <span className="text-xl font-bold tracking-tight">MediFlow AI</span>
        </div>
      </div>
      
      <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-primary-50 text-primary-700 font-medium' 
                  : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={`w-5 h-5 ${isActive ? 'text-primary-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                <span>{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active-indicator"
                    className="absolute left-0 w-1 h-8 bg-primary-600 rounded-r-full"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>
      
      <div className="p-4 border-t border-slate-100">
        <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-4 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-2 -mr-2 w-16 h-16 bg-white opacity-10 rounded-full blur-xl"></div>
          <h4 className="font-semibold text-sm mb-1">AI Agent Active</h4>
          <p className="text-xs text-primary-100 mb-3 opacity-90">Ready to assist with workflows</p>
          <div className="flex items-center gap-2 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
            Online
          </div>
        </div>
      </div>
    </div>
  );
}
