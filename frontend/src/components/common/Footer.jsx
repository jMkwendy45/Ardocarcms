import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Phone, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-ardo-navyDark text-slate-300 text-sm mt-auto border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <img src="/logo-icon.svg" alt="ARDO CARS Logo" className="w-10 h-10 object-contain" />
              <span className="text-xl font-black text-white tracking-tight">ARDO <span className="text-ardo-orange">CARS</span></span>
            </Link>
            <p className="text-xs text-slate-400 leading-relaxed">
              Nigeria's premier vehicle marketplace for buying, selling, comparing, and requesting exclusive imported cars directly from verified dealers and platform owners.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-4">Marketplace Nav</h4>
            <ul className="space-y-2.5 text-xs font-semibold">
              <li><Link to="/local-cars" className="hover:text-white transition-colors">Browse Local Vehicles</Link></li>
              <li><Link to="/import-cars" className="text-ardo-orange font-bold hover:underline">Exclusive Import Cars</Link></li>
              <li><Link to="/compare" className="hover:text-white transition-colors">Vehicle Comparison Tool</Link></li>
              <li><Link to="/register" className="hover:text-white transition-colors">Register as Car Dealer</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-4">Platform Trust</h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Verified Dealership Accounts</li>
              <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Exclusive Admin Direct Imports</li>
              <li className="flex items-center gap-2"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Direct Seller Contact</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-extrabold text-white uppercase tracking-wider mb-4">Contact & Support</h4>
            <div className="space-y-2 text-xs">
              <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-ardo-orange" /> Victoria Island, Lagos, Nigeria</p>
              <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-ardo-orange" /> +234 801 234 5678</p>
              <p className="flex items-center gap-2"><Mail className="w-4 h-4 text-ardo-orange" /> support@ardocars.com</p>
            </div>
          </div>

        </div>

        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} ARDO CARS Marketplace Platform. All rights reserved.</p>
          <div className="flex gap-4 font-semibold">
            <span className="hover:text-slate-300 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-slate-300 cursor-pointer">Terms of Service</span>
            <span className="hover:text-slate-300 cursor-pointer">Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
