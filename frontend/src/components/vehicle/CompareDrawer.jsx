import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Scale, X, ArrowRight } from 'lucide-react';
import { useCompare } from '../../context/CompareContext';
import { Button } from '../ui/Button';

export const CompareDrawer = () => {
  const { compareList, removeCompare, clearCompare } = useCompare();
  const navigate = useNavigate();

  if (compareList.length === 0) return null;

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-4xl bg-slate-900 text-white p-4 rounded-2xl shadow-2xl border border-slate-800 flex items-center justify-between gap-4 animate-slide-up">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-brand-600 rounded-xl"><Scale className="w-5 h-5" /></div>
        <div>
          <span className="text-sm font-bold block">Compare Vehicles ({compareList.length}/4)</span>
          <span className="text-xs text-slate-400 hidden sm:block">Select up to 4 vehicles to view side-by-side specification differences</span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex gap-2">
          {compareList.map(v => (
            <div key={v.id} className="relative group w-12 h-10 rounded-lg overflow-hidden border border-slate-700 bg-slate-800">
              <img src={v.images[0]} alt={v.model} className="w-full h-full object-cover" />
              <button onClick={() => removeCompare(v.id)} className="absolute inset-0 bg-slate-900/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <Button variant="primary" size="sm" onClick={() => navigate('/compare')}>
          Compare Now <ArrowRight className="w-4 h-4" />
        </Button>

        <button onClick={clearCompare} className="p-1.5 text-slate-400 hover:text-white">
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
