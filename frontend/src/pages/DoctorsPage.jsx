import React from 'react';
import { Users, Star, MapPin, Phone } from 'lucide-react';

const doctors = [
  { id: 1, name: 'Dr. Sarah Wilson', specialty: 'Cardiologist', hospital: 'City Heart Center', rating: 4.9 },
  { id: 2, name: 'Dr. Michael Chen', specialty: 'Pediatrician', hospital: 'Childrens Clinic', rating: 4.8 },
  { id: 3, name: 'Dr. Elena Rodriguez', specialty: 'Dermatologist', hospital: 'Skin Care Institute', rating: 4.7 },
  { id: 4, name: 'Dr. James Miller', specialty: 'Neurologist', hospital: 'Neural Health Group', rating: 4.9 },
];

const DoctorsPage = () => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Healthcare Professionals</h1>
        <p className="text-slate-500 text-sm">Browse and manage your medical network.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {doctors.map((doc) => (
          <div key={doc.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
            <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 font-bold text-2xl mb-4 mx-auto">
              {doc.name[4]}
            </div>
            <div className="text-center space-y-1">
              <h3 className="font-bold text-slate-900">{doc.name}</h3>
              <p className="text-xs text-blue-600 font-bold uppercase tracking-wider">{doc.specialty}</p>
              <div className="flex items-center justify-center gap-1 text-xs text-slate-400 py-2">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span>{doc.rating} Rating</span>
              </div>
            </div>
            <div className="mt-6 space-y-3 pt-4 border-t border-slate-50">
              <div className="flex items-center gap-2 text-slate-500 text-xs">
                <MapPin className="w-3 h-3" />
                <span>{doc.hospital}</span>
              </div>
              <div className="flex items-center gap-2 text-slate-500 text-xs">
                <Phone className="w-3 h-3" />
                <span>+1 (555) 000-0000</span>
              </div>
            </div>
            <button className="w-full mt-6 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-bold rounded-xl transition-colors">
              View Profile
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoctorsPage;
