import React from 'react';
import { Filter, RotateCcw } from 'lucide-react';
import { Select } from '../ui/Select';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

export const FilterSidebar = ({ filters, onChange, onReset }) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h3 className="font-bold text-slate-900 flex items-center gap-2">
          <Filter className="w-4 h-4 text-brand-600" /> Filter Vehicles
        </h3>
        <button onClick={onReset} className="text-xs font-semibold text-slate-400 hover:text-brand-600 flex items-center gap-1">
          <RotateCcw className="w-3 h-3" /> Reset
        </button>
      </div>

      <Input label="Search" placeholder="Toyota, Camry, etc..." value={filters.search || ''} onChange={e => onChange('search', e.target.value)} />
      <Select label="Make" value={filters.make || ''} onChange={e => onChange('make', e.target.value)} options={['All Makes', 'Toyota', 'Mercedes-Benz', 'Honda', 'Range Rover', 'Lexus', 'Tesla', 'Hyundai', 'BMW', 'Ford', 'Porsche']} />
      
      <div className="grid grid-cols-2 gap-2">
        <Input label="Min Price (₦)" type="number" placeholder="Min" value={filters.minPrice || ''} onChange={e => onChange('minPrice', e.target.value)} />
        <Input label="Max Price (₦)" type="number" placeholder="Max" value={filters.maxPrice || ''} onChange={e => onChange('maxPrice', e.target.value)} />
      </div>

      <Select label="Condition" value={filters.condition || ''} onChange={e => onChange('condition', e.target.value)} options={['All Conditions', 'Foreign Used', 'Nigerian Used', 'Brand New']} />
      <Select label="Transmission" value={filters.transmission || ''} onChange={e => onChange('transmission', e.target.value)} options={['All Transmissions', 'Automatic', 'Manual']} />
      <Select label="Fuel Type" value={filters.fuelType || ''} onChange={e => onChange('fuelType', e.target.value)} options={['All Fuel Types', 'Petrol', 'Diesel', 'Electric', 'Hybrid']} />
    </div>
  );
};
