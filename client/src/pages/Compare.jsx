import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, X, Plus } from 'lucide-react';
import { useCompare } from '../context/CompareContext';
import { formatPrice } from '../services/api';
import { Button } from '../components/ui/Button';

export const Compare = () => {
  const { compareList, removeCompare, clearCompare } = useCompare();

  if (compareList.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-brand-50 text-brand-600 flex items-center justify-center mx-auto">
          <Scale className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-extrabold text-slate-900">No Vehicles Selected for Comparison</h2>
        <p className="text-slate-500 text-sm max-w-md mx-auto">
          Browse local or import cars and click the compare icon on any listing to add vehicles to your side-by-side comparison matrix.
        </p>
        <Link to="/local-cars">
          <Button variant="primary" className="mt-4">Browse Marketplace</Button>
        </Link>
      </div>
    );
  }

  const specRows = [
    { label: 'Price', key: 'price', format: v => formatPrice(v) },
    { label: 'Year', key: 'year' },
    { label: 'Condition', key: 'condition' },
    { label: 'Mileage', key: 'mileage', format: v => `${v?.toLocaleString()} km` },
    { label: 'Transmission', key: 'transmission' },
    { label: 'Fuel Type', key: 'fuelType' },
    { label: 'Body Type', key: 'bodyType' },
    { label: 'Colour', key: 'colour' },
    { label: 'Location', key: 'location' },
    { label: 'Marketplace', key: 'listingType', format: v => v === 'IMPORT' ? 'Platform Exclusive Import' : 'Local Dealer Listing' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Vehicle Comparison Matrix</h1>
          <p className="text-xs sm:text-sm text-slate-500">Comparing {compareList.length} vehicle(s) side-by-side.</p>
        </div>
        <Button variant="ghost" size="sm" onClick={clearCompare}>Clear All</Button>
      </div>

      {/* Comparison Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50/50">
              <th className="p-4 w-48 text-xs font-bold uppercase tracking-wider text-slate-400">Specifications</th>
              {compareList.map(v => (
                <th key={v.id} className="p-4 w-64 align-top">
                  <div className="relative group space-y-2">
                    <button
                      onClick={() => removeCompare(v.id)}
                      className="absolute -top-2 -right-2 p-1 bg-slate-200 hover:bg-rose-500 hover:text-white rounded-full text-slate-600 transition-colors"
                      title="Remove from comparison"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <img src={v.images[0]} alt={v.model} className="w-full h-32 object-cover rounded-xl border border-slate-200" />
                    <h4 className="font-bold text-slate-900 text-sm line-clamp-1">{v.year} {v.make} {v.model}</h4>
                    <Link to={`/vehicles/${v.id}`}>
                      <Button variant="outline" size="sm" className="w-full mt-1">View Listing</Button>
                    </Link>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-700 font-medium">
            {specRows.map((row, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50/30'}>
                <td className="p-4 font-bold text-xs uppercase tracking-wider text-slate-500 bg-slate-50/80">{row.label}</td>
                {compareList.map(v => (
                  <td key={v.id} className="p-4 font-semibold text-slate-900">
                    {row.format ? row.format(v[row.key]) : (v[row.key] || 'N/A')}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
