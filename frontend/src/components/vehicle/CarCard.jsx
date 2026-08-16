import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Gauge, Fuel, ShieldCheck, Heart, Scale, Star, ArrowRight, Cog } from 'lucide-react';
import { formatPrice } from '../../services/api';
import { useCompare } from '../../context/CompareContext';
import { useFavourite } from '../../context/FavouriteContext';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';

export const CarCard = ({ vehicle }) => {
  const navigate = useNavigate();
  const { toggleCompare, isComparing } = useCompare();
  const { toggleFavourite, isFavourite } = useFavourite();
  const [imgSrc, setImgSrc] = useState(
    vehicle.images && vehicle.images[0]
      ? vehicle.images[0]
      : 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&auto=format&fit=crop&q=80'
  );
  
  const comparing = isComparing(vehicle.id);
  const favourited = isFavourite(vehicle.id);
  const fallbackImage = 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&auto=format&fit=crop&q=80';

  return (
    <div 
      onClick={() => navigate(`/vehicles/${vehicle.id}`)}
      className="group bg-white rounded-3xl border border-slate-200/90 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col cursor-pointer"
    >
      
      {/* Top Image Container with Rating Overlay */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <img
          src={imgSrc}
          onError={() => setImgSrc(fallbackImage)}
          alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          loading="lazy"
        />

        {/* Rating Badge Overlay */}
        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-full text-[11px] font-bold text-slate-800 shadow-md flex items-center gap-1 border border-slate-200/80">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>4.96</span>
          <span className="text-slate-400 font-normal text-[10px]">(672 reviews)</span>
        </div>

        {/* Listing Status Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10">
          {vehicle.listingType === 'IMPORT' ? (
            <Badge variant="gold" className="bg-ardo-orange text-white font-extrabold shadow-md border-0">
              <ShieldCheck className="w-3.5 h-3.5 mr-1" /> Direct Import
            </Badge>
          ) : (
            <Badge variant="brand" className="bg-ardo-navy text-white font-bold">{vehicle.condition}</Badge>
          )}
          {vehicle.status === 'SOLD' && <Badge variant="danger">SOLD</Badge>}
        </div>

        {/* Top Right Action Icons */}
        <div className="absolute top-3 right-3 flex gap-2 z-10" onClick={e => e.stopPropagation()}>
          <button
            onClick={() => toggleFavourite(vehicle)}
            className={`p-2.5 rounded-full backdrop-blur-md transition-all shadow-md ${favourited ? 'bg-rose-500 text-white' : 'bg-slate-900/60 text-white hover:bg-slate-900/90'}`}
            title="Save to Favourites"
          >
            <Heart className={`w-4 h-4 ${favourited ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={() => toggleCompare(vehicle)}
            className={`p-2.5 rounded-full backdrop-blur-md transition-all shadow-md ${comparing ? 'bg-ardo-orange text-white' : 'bg-slate-900/60 text-white hover:bg-slate-900/90'}`}
            title="Compare Vehicle"
          >
            <Scale className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Content Section (Navy & Orange Theme Match) */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
        
        <div>
          <h3 className="text-lg font-black text-ardo-navy group-hover:text-ardo-orange transition-colors line-clamp-1">
            {vehicle.make} {vehicle.model} {vehicle.year}
          </h3>
          
          <div className="flex items-center gap-1 text-xs text-slate-500 font-semibold mt-1">
            <MapPin className="w-3.5 h-3.5 text-slate-400" />
            <span>{vehicle.location || 'Lagos, Nigeria'}</span>
          </div>
        </div>

        {/* 2x2 Specs Grid */}
        <div className="grid grid-cols-2 gap-2 text-xs font-bold text-slate-600 pt-2 border-t border-slate-100">
          <div className="flex items-center gap-1.5">
            <Gauge className="w-3.5 h-3.5 text-slate-400" />
            <span>{vehicle.mileage ? vehicle.mileage.toLocaleString() : 0} km</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Cog className="w-3.5 h-3.5 text-slate-400" />
            <span>{vehicle.transmission}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Fuel className="w-3.5 h-3.5 text-slate-400" />
            <span>{vehicle.fuelType}</span>
          </div>
          <div className="flex items-center gap-1.5 text-slate-900 font-extrabold">
            <span>💺 {vehicle.bodyType || '5 Seats'}</span>
          </div>
        </div>

        {/* Bottom Price Bar & View Action Button */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
          <div>
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Price</span>
            <span className="text-xl font-black text-ardo-navy">{formatPrice(vehicle.price)}</span>
          </div>

          <Button 
            variant="outline"
            size="sm"
            className="bg-slate-50 border-slate-200 text-ardo-navy hover:bg-ardo-orange hover:text-white hover:border-ardo-orange font-extrabold rounded-xl transition-all"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/vehicles/${vehicle.id}`);
            }}
          >
            View Details
          </Button>
        </div>

      </div>

    </div>
  );
};
