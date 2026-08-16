import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, Heart, Scale, LogOut, Menu, X, PlusCircle, Phone, Mail } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCompare } from '../../context/CompareContext';
import { useFavourite } from '../../context/FavouriteContext';
import { Button } from '../ui/Button';

export const Navbar = () => {
  const { user, logout } = useAuth();
  const { compareList } = useCompare();
  const { favourites } = useFavourite();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="w-full">
      {/* Top Announcement Strip */}
      <div className="bg-ardo-navyDark text-slate-300 text-xs py-2.5 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          
          <div className="flex items-center gap-5 text-[11px] font-medium">
            <span className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-ardo-orange" /> +234 801 234 5678</span>
            <span className="hidden md:flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-ardo-orange" /> sales@ardocars.com</span>
          </div>

          <div className="flex items-center gap-2 bg-ardo-orange/15 border border-ardo-orange/25 px-3.5 py-0.5 rounded-full text-[11px] text-orange-200 font-medium">
            <span>🔥 Over 800+ Verified Collection Cars Available</span>
            <Link to="/import-cars" className="font-bold underline text-ardo-orange hover:text-white">Explore Imports →</Link>
          </div>

          <div className="hidden sm:flex items-center gap-3 text-[11px] font-bold text-slate-400">
            <span>EN</span>
            <span>•</span>
            <span className="text-white">NGN (₦)</span>
          </div>

        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200/80 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group">
              <img src="/logo-icon.svg" alt="ARDO CARS Logo" className="w-10 h-10 object-contain group-hover:scale-105 transition-transform" />
              <div className="flex flex-col">
                <span className="text-2xl font-black tracking-tight text-ardo-navy flex items-center gap-1">
                  ARDO <span className="text-ardo-orange">CARS</span>
                </span>
                <span className="text-[9px] text-slate-400 font-extrabold uppercase tracking-widest block -mt-1">Car Marketplace</span>
              </div>
            </Link>

            {/* Nav Menu */}
            <nav className="hidden md:flex items-center gap-7 text-sm font-bold text-slate-700">
              <Link to="/" className="hover:text-ardo-navy transition-colors">Home</Link>
              <Link to="/local-cars" className="hover:text-ardo-navy transition-colors">Vehicles</Link>
              
              {/* Exclusive Import Tab */}
              <Link to="/import-cars" className="flex items-center gap-1.5 text-white bg-ardo-orange hover:bg-ardo-orangeHover px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-xs">
                <ShieldCheck className="w-4 h-4 text-white" /> Exclusive Import Cars
              </Link>
              
              <Link to="/compare" className="hover:text-ardo-navy transition-colors">Compare</Link>
              <Link to="/register" className="hover:text-ardo-navy transition-colors">Sell Your Car</Link>
            </nav>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-4">
              <Link to="/compare" className="relative p-2 rounded-xl text-slate-700 hover:text-ardo-navy hover:bg-slate-100 transition-colors" title="Compare Vehicles">
                <Scale className="w-5 h-5" />
                {compareList.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-ardo-orange text-white rounded-full text-xs font-bold flex items-center justify-center shadow-xs">
                    {compareList.length}
                  </span>
                )}
              </Link>

              <Link to="/customer/dashboard" className="relative p-2 rounded-xl text-slate-700 hover:text-ardo-navy hover:bg-slate-100 transition-colors" title="Saved Vehicles">
                <Heart className="w-5 h-5" />
                {favourites.length > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-rose-500 text-white rounded-full text-xs font-bold flex items-center justify-center shadow-xs">
                    {favourites.length}
                  </span>
                )}
              </Link>

              {user ? (
                <div className="flex items-center gap-3">
                  {user.role === 'BUSINESS' && (
                    <Button variant="orange" size="sm" onClick={() => navigate('/business/dashboard')}>
                      <PlusCircle className="w-4 h-4" /> Dealer Dashboard
                    </Button>
                  )}
                  {user.role === 'ADMIN' && (
                    <Button variant="gold" size="sm" onClick={() => navigate('/admin/dashboard')}>
                      <ShieldCheck className="w-4 h-4" /> Admin Portal
                    </Button>
                  )}
                  <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
                    <span className="text-xs font-bold text-ardo-navy">{user.name}</span>
                    <button onClick={logout} className="p-2 text-slate-400 hover:text-rose-600 transition-colors" title="Logout">
                      <LogOut className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <Link to="/login" className="text-sm font-bold text-slate-700 hover:text-ardo-navy transition-colors px-3 py-2">
                    Sign In
                  </Link>
                  <Button variant="orange" size="md" onClick={() => navigate('/register')} className="rounded-full px-6">
                    + Add Listing
                  </Button>
                </div>
              )}
            </div>

            {/* Mobile menu button */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-slate-800">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-3 font-bold text-slate-800">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-50">Home</Link>
            <Link to="/local-cars" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-50">Vehicles</Link>
            <Link to="/import-cars" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg text-white bg-ardo-orange font-bold">Exclusive Import Cars</Link>
            <Link to="/compare" onClick={() => setMobileMenuOpen(false)} className="block px-3 py-2 rounded-lg hover:bg-slate-50">Compare ({compareList.length})</Link>
            {user ? (
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <Button variant="outline" className="w-full" onClick={() => { logout(); setMobileMenuOpen(false); }}>Logout</Button>
              </div>
            ) : (
              <div className="pt-3 border-t border-slate-200 space-y-2">
                <Button variant="outline" className="w-full" onClick={() => { navigate('/login'); setMobileMenuOpen(false); }}>Sign In</Button>
                <Button variant="orange" className="w-full" onClick={() => { navigate('/register'); setMobileMenuOpen(false); }}>+ Add Listing</Button>
              </div>
            )}
          </div>
        )}
      </header>
    </div>
  );
};
