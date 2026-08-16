import React, { useState, useEffect } from 'react';
import { ShieldCheck, Truck, Globe, Clock, PlusCircle } from 'lucide-react';
import api from '../services/api';
import { CarCard } from '../components/vehicle/CarCard';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import { ImportRequestModal } from '../components/modal/ImportRequestModal';

export const ImportCars = () => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    api.get('/import-cars')
      .then(res => setVehicles(res.data.vehicles))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Exclusive Header Banner */}
      <div className="bg-slate-950 text-white rounded-3xl p-8 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase">
            <ShieldCheck className="w-4 h-4" /> Controlled Exclusively by Platform Owner
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Import Cars Marketplace
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
            All vehicles in this section are imported, verified, and managed strictly by the Platform Owner. Third-party business users are prohibited from uploading listings here, ensuring 100% verified provenance and port tracking.
          </p>
        </div>

        <Button variant="gold" size="lg" onClick={() => setModalOpen(true)} className="whitespace-nowrap">
          <PlusCircle className="w-5 h-5" /> Request Custom Vehicle Import
        </Button>
      </div>

      {/* Guarantee Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-amber-50 rounded-xl text-amber-600"><Globe className="w-6 h-6" /></div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Direct Sourcing</h4>
            <p className="text-xs text-slate-500 mt-1">Sourced directly from verified auctions in Germany, USA, Japan, and Dubai.</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-blue-50 rounded-xl text-blue-600"><Truck className="w-6 h-6" /></div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Port Tracking & Clearance</h4>
            <p className="text-xs text-slate-500 mt-1">Live tracking from vessel loading to Lagos Customs clearing.</p>
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-start gap-4">
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600"><Clock className="w-6 h-6" /></div>
          <div>
            <h4 className="font-bold text-slate-900 text-sm">Escrow Handover</h4>
            <p className="text-xs text-slate-500 mt-1">Full inspect-and-verify money-back guarantee on delivery.</p>
          </div>
        </div>
      </div>

      {/* Available Imports Grid */}
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-slate-900">Available Imported Vehicles</h2>
        
        {loading ? (
          <Spinner size="lg" />
        ) : vehicles.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-slate-200 space-y-3">
            <p className="text-base font-bold text-slate-700">No imported vehicles currently listed</p>
            <Button variant="gold" onClick={() => setModalOpen(true)}>Submit Custom Import Request</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {vehicles.map(v => (
              <CarCard key={v.id} vehicle={v} />
            ))}
          </div>
        )}
      </div>

      <ImportRequestModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
};
