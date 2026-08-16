import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Gauge, Fuel, Cog, Palette, MapPin, CheckCircle2, ShieldAlert, Heart, Scale, ShieldCheck } from 'lucide-react';
import api, { formatPrice } from '../services/api';
import { GalleryViewer } from '../components/vehicle/GalleryViewer';
import { SpecItem } from '../components/vehicle/SpecItem';
import { SellerCard } from '../components/vehicle/SellerCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Spinner } from '../components/ui/Spinner';
import { useCompare } from '../context/CompareContext';
import { useFavourite } from '../context/FavouriteContext';
import { ContactModal } from '../components/modal/ContactModal';
import { ReportModal } from '../components/modal/ReportModal';

export const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [vehicle, setVehicle] = useState(null);
  const [loading, setLoading] = useState(true);
  const [contactOpen, setContactOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);

  const { toggleCompare, isComparing } = useCompare();
  const { toggleFavourite, isFavourite } = useFavourite();

  useEffect(() => {
    api.get(`/vehicles/${id}`)
      .then(res => setVehicle(res.data.vehicle))
      .catch(err => {
        console.error(err);
        navigate('/local-cars');
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Spinner size="lg" className="min-h-[60vh]" />;
  if (!vehicle) return null;

  const comparing = isComparing(vehicle.id);
  const favourited = isFavourite(vehicle.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2 mb-1">
            {vehicle.listingType === 'IMPORT' ? (
              <Badge variant="gold"><ShieldCheck className="w-3.5 h-3.5 mr-1" /> Platform Direct Import</Badge>
            ) : (
              <Badge variant="brand">{vehicle.condition}</Badge>
            )}
            <span className="text-xs text-slate-500 font-semibold flex items-center gap-1"><MapPin className="w-3.5 h-3.5" />{vehicle.location}</span>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900">{vehicle.year} {vehicle.make} {vehicle.model}</h1>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">Listing Price</span>
            <span className="text-3xl font-black text-slate-900">{formatPrice(vehicle.price)}</span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => toggleFavourite(vehicle)}
              className={`p-3 rounded-xl border transition-all ${favourited ? 'bg-rose-500 text-white border-rose-500' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}
              title="Save vehicle"
            >
              <Heart className={`w-5 h-5 ${favourited ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={() => toggleCompare(vehicle)}
              className={`p-3 rounded-xl border transition-all ${comparing ? 'bg-brand-600 text-white border-brand-600' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'}`}
              title="Compare vehicle"
            >
              <Scale className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left 2 Cols: Gallery & Specs */}
        <div className="lg:col-span-2 space-y-8">
          <GalleryViewer images={vehicle.images} />

          {/* Exclusive Import Details Banner if applicable */}
          {vehicle.listingType === 'IMPORT' && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 space-y-2">
              <h4 className="font-bold text-amber-900 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-amber-600" /> Platform Owner Import Details
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs text-amber-950 pt-2">
                <div><span className="font-semibold block text-amber-700">Country of Origin:</span> {vehicle.countryOfOrigin || 'Germany'}</div>
                <div><span className="font-semibold block text-amber-700">Import Status:</span> {vehicle.importStatus || 'In Transit'}</div>
                <div><span className="font-semibold block text-amber-700">Delivery Est:</span> {vehicle.estimatedArrival || '10-14 days'}</div>
              </div>
            </div>
          )}

          {/* Specifications Breakdown */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900">Vehicle Specifications</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <SpecItem icon={Calendar} label="Year" value={vehicle.year} />
              <SpecItem icon={Gauge} label="Mileage" value={`${vehicle.mileage?.toLocaleString()} km`} />
              <SpecItem icon={Cog} label="Transmission" value={vehicle.transmission} />
              <SpecItem icon={Fuel} label="Fuel Type" value={vehicle.fuelType} />
              <SpecItem icon={Palette} label="Body / Colour" value={`${vehicle.bodyType} • ${vehicle.colour}`} />
              <SpecItem icon={CheckCircle2} label="Condition" value={vehicle.condition} />
            </div>
          </div>

          {/* Description */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <h3 className="text-lg font-bold text-slate-900">Seller Description</h3>
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{vehicle.description}</p>
          </div>

          {/* Key Features */}
          {vehicle.features && vehicle.features.length > 0 && (
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-900">Key Features & Options</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {vehicle.features.map((feat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {feat}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Col: Seller Card & Actions */}
        <div className="space-y-6">
          <SellerCard seller={vehicle.seller} onContactClick={() => setContactOpen(true)} />

          <button
            onClick={() => setReportOpen(true)}
            className="w-full text-center text-xs font-semibold text-slate-400 hover:text-rose-600 flex items-center justify-center gap-1 py-2"
          >
            <ShieldAlert className="w-4 h-4" /> Report suspicious listing
          </button>
        </div>

      </div>

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} vehicle={vehicle} />
      <ReportModal isOpen={reportOpen} onClose={() => setReportOpen(false)} vehicle={vehicle} />
    </div>
  );
};
