import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchInteractions } from '../features/interactions/interactionSlice';
import { fetchAppointments } from '../features/appointments/appointmentSlice';
import { 
  Users, 
  Calendar, 
  MessageSquare, 
  TrendingUp,
  Clock,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const StatCard = ({ title, value, icon: Icon, color, description }) => (
  <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className="flex items-start justify-between mb-4">
      <div className={`p-3 rounded-2xl ${color} bg-opacity-10 text-opacity-100`}>
        <Icon className="w-6 h-6" />
      </div>
      <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg flex items-center gap-1">
        <TrendingUp className="w-3 h-3" /> +12%
      </span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium">{title}</h3>
    <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
    <p className="text-xs text-slate-400 mt-2">{description}</p>
  </div>
);

const DashboardPage = () => {
  const dispatch = useDispatch();
  const { items: interactions, isLoading: intLoading } = useSelector((state) => state.interactions);
  const { items: appointments, isLoading: appLoading } = useSelector((state) => state.appointments);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchInteractions());
    dispatch(fetchAppointments());
  }, [dispatch]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user?.name?.split(' ')[0]}!</h1>
        <p className="text-slate-500">Here's what's happening with your medical network today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Interactions" 
          value={interactions?.length || 0} 
          icon={MessageSquare} 
          color="text-blue-600 bg-blue-600"
          description="Logged in the last 30 days"
        />
        <StatCard 
          title="Appointments" 
          value={appointments?.length || 0} 
          icon={Calendar} 
          color="text-purple-600 bg-purple-600"
          description="Scheduled for this week"
        />
        <StatCard 
          title="Active Doctors" 
          value="48" 
          icon={Users} 
          color="text-emerald-600 bg-emerald-600"
          description="In your CRM network"
        />
        <StatCard 
          title="Brochures Sent" 
          value="124" 
          icon={Clock} 
          color="text-orange-600 bg-orange-600"
          description="To healthcare professionals"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity Table */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-50 flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">Recent Interactions</h2>
            <Link to="/interactions" className="text-sm text-blue-600 font-medium hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                  <th className="px-6 py-4">Doctor</th>
                  <th className="px-6 py-4">Type</th>
                  <th className="px-6 py-4">Sentiment</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {interactions?.slice(0, 5).map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-slate-900">{item.doctor_name}</td>
                    <td className="px-6 py-4">
                      <span className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg capitalize">
                        {item.interaction_type}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs px-2 py-1 rounded-lg capitalize ${
                        item.sentiment === 'positive' ? 'bg-emerald-50 text-emerald-600' : 
                        item.sentiment === 'negative' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {item.sentiment}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      {new Date(item.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
                {interactions.length === 0 && (
                  <tr>
                    <td colSpan="4" className="px-6 py-12 text-center text-slate-400 italic">No recent interactions found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Quick Actions */}
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-fit">
          <h2 className="text-lg font-bold text-slate-900 mb-6">AI Assistant</h2>
          <div className="space-y-4">
            <Link 
              to="/ai-assistant" 
              className="block p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:border-blue-200 hover:bg-blue-50 transition-all group"
            >
              <h3 className="text-sm font-semibold text-slate-800 group-hover:text-blue-700">Find a Doctor</h3>
              <p className="text-xs text-slate-500 mt-1">Ask AI to suggest specialists based on patient symptoms.</p>
            </Link>
            <Link 
              to="/ai-assistant" 
              className="block p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:border-blue-200 hover:bg-blue-50 transition-all group"
            >
              <h3 className="text-sm font-semibold text-slate-800 group-hover:text-blue-700">Log Interaction</h3>
              <p className="text-xs text-slate-500 mt-1">Quickly summarize and log a call or meeting.</p>
            </Link>
            <Link 
              to="/ai-assistant" 
              className="block p-4 bg-slate-50 border border-slate-100 rounded-2xl hover:border-blue-200 hover:bg-blue-50 transition-all group"
            >
              <h3 className="text-sm font-semibold text-slate-800 group-hover:text-blue-700">Research Brochure</h3>
              <p className="text-xs text-slate-500 mt-1">Find relevant medical educational materials.</p>
            </Link>
          </div>
          <button className="w-full mt-6 py-3 bg-blue-600 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all">
            Open Full Assistant
          </button>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
