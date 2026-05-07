import React from 'react';
import { FileText, Download, ExternalLink, Shield } from 'lucide-react';

const brochures = [
  { id: 1, title: 'Cardiovascular Health 2024', size: '2.4 MB', category: 'Cardiology' },
  { id: 2, title: 'Pediatric Vaccination Guide', size: '1.8 MB', category: 'Pediatrics' },
  { id: 3, title: 'Neurology Advanced Protocols', size: '3.1 MB', category: 'Neurology' },
  { id: 4, title: 'Dermatology Product Catalog', size: '4.5 MB', category: 'Dermatology' },
];

const BrochuresPage = () => {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Medical Brochures</h1>
          <p className="text-slate-500 text-sm">Educational materials for HCPs and patients.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 text-[10px] font-bold rounded-lg uppercase tracking-wider">
          <Shield className="w-3 h-3" /> Compliance Verified
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {brochures.map((item) => (
          <div key={item.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex gap-4 hover:shadow-md transition-all group">
            <div className="shrink-0 w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors">
              <FileText className="w-6 h-6" />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-slate-900 truncate">{item.title}</h3>
              <p className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-1">{item.category}</p>
              <div className="flex items-center justify-between mt-4">
                <span className="text-xs text-slate-400 font-medium">{item.size}</span>
                <div className="flex gap-2">
                  <button className="p-2 hover:bg-slate-50 text-slate-400 hover:text-blue-600 rounded-lg">
                    <Download className="w-4 h-4" />
                  </button>
                  <button className="p-2 hover:bg-slate-50 text-slate-400 hover:text-blue-600 rounded-lg">
                    <ExternalLink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BrochuresPage;
