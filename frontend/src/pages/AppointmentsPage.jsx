import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAppointments } from '../features/appointments/appointmentSlice';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  MoreVertical,
  CheckCircle2,
  XCircle,
  AlertCircle
} from 'lucide-react';

const AppointmentsPage = () => {
  const dispatch = useDispatch();
  const { items: appointments, isLoading } = useSelector((state) => state.appointments);

  useEffect(() => {
    dispatch(fetchAppointments());
  }, [dispatch]);

  const StatusBadge = ({ status }) => {
    const styles = {
      scheduled: 'bg-blue-50 text-blue-600',
      completed: 'bg-emerald-50 text-emerald-600',
      cancelled: 'bg-red-50 text-red-600',
    };
    return (
      <span className={`text-[10px] font-bold px-2 py-1 rounded-lg uppercase tracking-wider ${styles[status] || styles.scheduled}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Appointments</h1>
          <p className="text-slate-500 text-sm">Manage upcoming visits and checkup schedules.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {appointments?.map((app) => (
          <div key={app.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between mb-6">
              <div className="p-3 bg-slate-50 rounded-2xl">
                <Calendar className="w-6 h-6 text-slate-400" />
              </div>
              <StatusBadge status={app.status} />
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-slate-900">Patient Consultation</h3>
                <p className="text-xs text-slate-400 mt-1">ID: #{app.id}00234</p>
              </div>

              <div className="space-y-2.5 pt-4 border-t border-slate-50">
                <div className="flex items-center gap-3 text-slate-600">
                  <Clock className="w-4 h-4" />
                  <span className="text-sm">{new Date(app.appointment_date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">{new Date(app.appointment_date).toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-3 text-slate-600">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm">Main Medical Center</span>
                </div>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between pt-4 border-t border-slate-50">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-[10px] font-bold text-blue-600">
                  P
                </div>
                <span className="text-xs font-medium text-slate-600">Patient #{app.patient_id}</span>
              </div>
              <button className="text-slate-300 hover:text-slate-600">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}

        {appointments.length === 0 && !isLoading && (
          <div className="col-span-full py-20 bg-white rounded-3xl border border-dashed border-slate-200 flex flex-col items-center justify-center text-slate-400">
            <Calendar className="w-12 h-12 mb-4 opacity-20" />
            <p className="text-sm font-medium">No appointments scheduled.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AppointmentsPage;
