import React from 'react';

export const SpecItem = ({ icon: Icon, label, value }) => {
  return (
    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100">
      {Icon && <div className="p-2 bg-white rounded-lg border border-slate-200 text-brand-600 shadow-2xs"><Icon className="w-4 h-4" /></div>}
      <div>
        <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">{label}</span>
        <span className="text-sm font-bold text-slate-900">{value || 'N/A'}</span>
      </div>
    </div>
  );
};
