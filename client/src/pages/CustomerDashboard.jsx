import React from 'react';
import { Heart, MessageSquare, Car, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useFavourite } from '../context/FavouriteContext';
import { CarCard } from '../components/vehicle/CarCard';
import { Button } from '../components/ui/Button';

export const CustomerDashboard = () => {
  const { user } = useAuth();
  const { favourites } = useFavourite();

  if (!user) {
    return (
      <div className="max-w-md mx-auto py-16 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-900">Please Sign In to Access Customer Portal</h2>
        <Link to="/login"><Button variant="primary">Sign In Now</Button></Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Customer Dashboard</h1>
          <p className="text-xs text-slate-500 mt-0.5">Welcome back, {user.name} ({user.email})</p>
        </div>
        <Link to="/local-cars"><Button variant="outline" size="sm">Explore Cars</Button></Link>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Heart className="w-5 h-5 text-rose-500" /> Saved / Favourite Vehicles ({favourites.length})
        </h2>

        {favourites.length === 0 ? (
          <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
            <p className="text-sm font-bold text-slate-700">No saved vehicles yet</p>
            <p className="text-xs text-slate-500">Click the heart icon on any vehicle card to save it for quick access here.</p>
            <Link to="/local-cars"><Button variant="primary" size="sm" className="mt-2">Browse Marketplace</Button></Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favourites.map(v => (
              <CarCard key={v.id} vehicle={v} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
