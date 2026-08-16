import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../services/api';
import { CarCard } from '../components/vehicle/CarCard';
import { FilterSidebar } from '../components/vehicle/FilterSidebar';
import { Select } from '../components/ui/Select';
import { Spinner } from '../components/ui/Spinner';

export const LocalCars = () => {
  const [searchParams] = useSearchParams();
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    make: searchParams.get('make') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    condition: '',
    transmission: '',
    fuelType: '',
    sort: 'newest'
  });

  const fetchVehicles = () => {
    setLoading(true);
    const cleanParams = {};
    Object.keys(filters).forEach(k => {
      if (filters[k] && !filters[k].startsWith('All')) {
        cleanParams[k] = filters[k];
      }
    });

    api.get('/vehicles/local', { params: cleanParams })
      .then(res => setVehicles(res.data.vehicles))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchVehicles();
  }, [filters]);

  const handleFilterChange = (key, val) => {
    setFilters(prev => ({ ...prev, [key]: val }));
  };

  const handleReset = () => {
    setFilters({ search: '', make: '', minPrice: '', maxPrice: '', condition: '', transmission: '', fuelType: '', sort: 'newest' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Local Cars Marketplace</h1>
          <p className="text-xs sm:text-sm text-slate-500">Browse verified local cars listed by approved automobile dealers and sellers across Nigeria.</p>
        </div>
        <div className="w-full sm:w-48">
          <Select value={filters.sort} onChange={e => handleFilterChange('sort', e.target.value)} options={[
            { label: 'Newest First', value: 'newest' },
            { label: 'Price: Low to High', value: 'price_asc' },
            { label: 'Price: High to Low', value: 'price_desc' },
            { label: 'Year: Newest', value: 'year_desc' },
            { label: 'Lowest Mileage', value: 'mileage_asc' }
          ]} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <FilterSidebar filters={filters} onChange={handleFilterChange} onReset={handleReset} />
        </div>

        <div className="lg:col-span-3 space-y-4">
          {loading ? (
            <Spinner size="lg" />
          ) : vehicles.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
              <p className="text-base font-bold text-slate-700">No matching vehicles found</p>
              <p className="text-xs text-slate-500">Try adjusting your filters or search terms.</p>
              <button onClick={handleReset} className="text-xs font-bold text-brand-600 underline">Reset Filters</button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {vehicles.map(v => (
                <CarCard key={v.id} vehicle={v} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
