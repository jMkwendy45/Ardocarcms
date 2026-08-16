import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, ShieldCheck, Car, ArrowRight, CheckCircle2, ChevronRight, Filter, RotateCcw, MapPin, Sparkles, ChevronLeft } from 'lucide-react';
import api from '../services/api';
import { CarCard } from '../components/vehicle/CarCard';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import { ImportRequestModal } from '../components/modal/ImportRequestModal';

export const Home = () => {
  const [allVehicles, setAllVehicles] = useState([]);
  const [filteredVehicles, setFilteredVehicles] = useState([]);
  const [importVehicles, setImportVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [importModalOpen, setImportModalOpen] = useState(false);

  // Search Pills & Filter State
  const [categoryFilter, setCategoryFilter] = useState('All'); // 'All' | 'New' | 'Used' | 'Import'
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedBodyType, setSelectedBodyType] = useState('');

  const [searchState, setSearchState] = useState({
    location: '', make: '', priceRange: '', condition: ''
  });

  // Hero Slider State & Auto Rotation
  const heroSlides = [
    {
      title: "Looking for a vehicle? You're in the perfect spot.",
      subtitle: "Explore thousands of verified cars from trusted sellers across Nigeria. Best prices. Direct platform imports.",
      image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=1600&auto=format&fit=crop&q=80",
      badge: "Featured Showroom Collection",
      highlight: "Porsche Cayenne Turbo GT"
    },
    {
      title: "Direct Platform Owner Exclusive Imports",
      subtitle: "Verified foreign vehicles directly imported from Germany, USA & Dubai with full customs clearance.",
      image: "https://images.unsplash.com/photo-1520050206274-a1ae44613e6d?w=1600&auto=format&fit=crop&q=80",
      badge: "Platform Exclusive Sourcing",
      highlight: "Mercedes-AMG G 63 V8"
    },
    {
      title: "Drive Your Dreams With Guaranteed Inspection",
      subtitle: "Connect with verified car dealerships nationwide with instant WhatsApp chat and direct phone calls.",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1600&auto=format&fit=crop&q=80",
      badge: "Verified Dealer Marketplace",
      highlight: "BMW M4 Competition Coupe"
    }
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([
      api.get('/vehicles/local'),
      api.get('/import-cars')
    ]).then(([localRes, importRes]) => {
      setAllVehicles(localRes.data.vehicles);
      setFilteredVehicles(localRes.data.vehicles);
      setImportVehicles(importRes.data.vehicles);
    }).catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  // Filter listings dynamically
  useEffect(() => {
    let list = [...allVehicles];

    if (categoryFilter === 'New') {
      list = list.filter(v => v.condition.toLowerCase().includes('brand new'));
    } else if (categoryFilter === 'Used') {
      list = list.filter(v => v.condition.toLowerCase().includes('used'));
    } else if (categoryFilter === 'Import') {
      list = importVehicles;
    }

    if (selectedBrand) {
      list = list.filter(v => v.make.toLowerCase() === selectedBrand.toLowerCase());
    }

    if (selectedBodyType) {
      list = list.filter(v => v.bodyType.toLowerCase() === selectedBodyType.toLowerCase());
    }

    if (searchState.make) {
      list = list.filter(v => v.make.toLowerCase() === searchState.make.toLowerCase());
    }

    if (searchState.location) {
      list = list.filter(v => v.location.toLowerCase().includes(searchState.location.toLowerCase()));
    }

    setFilteredVehicles(list);
  }, [categoryFilter, selectedBrand, selectedBodyType, searchState, allVehicles, importVehicles]);

  const handleBrandClick = (brandName) => {
    setSelectedBrand(prev => (prev === brandName ? '' : brandName));
  };

  const handleBodyTypeClick = (typeName) => {
    setSelectedBodyType(prev => (prev === typeName ? '' : typeName));
  };

  const resetFilters = () => {
    setCategoryFilter('All');
    setSelectedBrand('');
    setSelectedBodyType('');
    setSearchState({ location: '', make: '', priceRange: '', condition: '' });
  };

  const brands = [
    { name: 'Toyota', logo: 'https://cdn.simpleicons.org/toyota/00205B' },
    { name: 'Mercedes-Benz', logo: 'https://cdn.simpleicons.org/mercedes/00205B' },
    { name: 'BMW', logo: 'https://cdn.simpleicons.org/bmw/00205B' },
    { name: 'Honda', logo: 'https://cdn.simpleicons.org/honda/00205B' },
    { name: 'Audi', logo: 'https://cdn.simpleicons.org/audi/00205B' },
    { name: 'Lexus', logo: 'https://cdn.simpleicons.org/lexus/00205B' },
    { name: 'Porsche', logo: 'https://cdn.simpleicons.org/porsche/00205B' },
    { name: 'Ford', logo: 'https://cdn.simpleicons.org/ford/00205B' }
  ];

  const bodyTypes = [
    { name: 'SUV', count: '1,200+ Vehicles', image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=500&auto=format&fit=crop&q=80' },
    { name: 'Sedan', count: '950+ Vehicles', image: 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=500&auto=format&fit=crop&q=80' },
    { name: 'Truck', count: '320+ Vehicles', image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500&auto=format&fit=crop&q=80' },
    { name: 'Coupe', count: '180+ Vehicles', image: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=500&auto=format&fit=crop&q=80' }
  ];

  return (
    <div className="space-y-16 pb-20 bg-slate-50">
      
      {/* ANIMATED FULL WIDTH HERO SHOWROOM SLIDER */}
      <section className="relative bg-ardo-navyDark text-white pt-12 pb-28 overflow-hidden min-h-[580px]">
        
        {/* Animated Slide Background Images */}
        {heroSlides.map((slide, idx) => (
          <div
            key={idx}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-40 scale-105' : 'opacity-0 scale-100'}`}
            style={{ transition: 'opacity 1s ease-in-out, transform 8s ease' }}
          >
            <img
              src={slide.image}
              alt={slide.highlight}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-ardo-navyDark via-ardo-navy/90 to-slate-950/70"></div>
          </div>
        ))}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8">
          
          {/* Animated Hero Content */}
          <div className="max-w-3xl space-y-4 animate-fade-in-up">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-ardo-orange/20 border border-ardo-orange/40 text-ardo-orange text-xs font-black uppercase tracking-wider animate-pulse">
              <Sparkles className="w-3.5 h-3.5" /> {heroSlides[currentSlide].badge}
            </span>
            
            <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight transition-all duration-500">
              {heroSlides[currentSlide].title.split('?')[0]}? <br />
              <span className="text-ardo-orange">{heroSlides[currentSlide].title.split('?')[1] || heroSlides[currentSlide].highlight}</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base font-medium max-w-xl">
              {heroSlides[currentSlide].subtitle}
            </p>

            {/* Checkmarks Row */}
            <div className="flex flex-wrap items-center gap-6 pt-2 text-xs sm:text-sm font-semibold text-slate-200">
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-ardo-orange" /> High quality at a low cost</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-ardo-orange" /> Verified dealership network</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-ardo-orange" /> Direct platform imports</span>
            </div>
          </div>

          {/* Slider Indicators & Manual Controls */}
          <div className="flex items-center gap-3 pt-2">
            {heroSlides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`h-2.5 rounded-full transition-all duration-300 ${i === currentSlide ? 'w-8 bg-ardo-orange' : 'w-2.5 bg-white/40 hover:bg-white/80'}`}
                title={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          {/* FLOATING WHITE GLASS SEARCH CARD (ANIMATED) */}
          <div className="bg-white text-slate-900 p-6 sm:p-8 rounded-3xl shadow-2xl border border-slate-200/80 max-w-5xl animate-fade-in-up">
            
            {/* Orange Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 mb-6 border-b border-slate-100 pb-4">
              {['All', 'New', 'Used', 'Import'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoryFilter(cat)}
                  className={`px-5 py-2 rounded-full text-xs font-black transition-all ${categoryFilter === cat ? 'bg-ardo-orange text-white shadow-md shadow-orange-500/20 scale-105' : 'bg-slate-100 text-slate-800 hover:bg-slate-200'}`}
                >
                  {cat === 'All' ? 'All Cars' : cat === 'New' ? 'New Cars' : cat === 'Used' ? 'Used Cars' : 'Exclusive Import Cars'}
                </button>
              ))}
            </div>

            {/* 4 Column Inputs */}
            <form onSubmit={e => e.preventDefault()} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">Pick Up / Search Location</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-9 pr-4 py-3 text-xs font-bold focus:outline-none focus:border-ardo-orange"
                    value={searchState.location}
                    onChange={e => setSearchState({ ...searchState, location: e.target.value })}
                  >
                    <option value="">All Locations, Nigeria</option>
                    <option value="Lagos">Lagos, Nigeria</option>
                    <option value="Abuja">Abuja, FCT</option>
                    <option value="Port Harcourt">Port Harcourt, Rivers</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">Make / Model</label>
                <div className="relative">
                  <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <select
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-9 pr-4 py-3 text-xs font-bold focus:outline-none focus:border-ardo-orange"
                    value={searchState.make}
                    onChange={e => setSearchState({ ...searchState, make: e.target.value })}
                  >
                    <option value="">All Makes & Models</option>
                    <option value="Toyota">Toyota</option>
                    <option value="Mercedes-Benz">Mercedes-Benz</option>
                    <option value="Honda">Honda</option>
                    <option value="Range Rover">Range Rover</option>
                    <option value="Lexus">Lexus</option>
                    <option value="BMW">BMW</option>
                    <option value="Porsche">Porsche</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1">Condition</label>
                <select
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-bold focus:outline-none focus:border-ardo-orange"
                  value={searchState.condition}
                  onChange={e => setSearchState({ ...searchState, condition: e.target.value })}
                >
                  <option value="">All Conditions</option>
                  <option value="Foreign Used">Foreign Used (Tokunbo)</option>
                  <option value="Brand New">Brand New</option>
                  <option value="Nigerian Used">Nigerian Used</option>
                </select>
              </div>

              <div className="flex items-end">
                <Button 
                  variant="orange" 
                  className="w-full h-[46px] rounded-2xl font-black shadow-lg shadow-orange-500/20 text-xs"
                  onClick={() => navigate('/local-cars')}
                >
                  <Search className="w-4 h-4 mr-1" /> Find a Vehicle ({filteredVehicles.length})
                </Button>
              </div>
            </form>

          </div>

        </div>
      </section>

      {/* PREMIUM BRANDS CAROUSEL / ROW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-ardo-navy">Premium Brands</h2>
            <p className="text-xs text-slate-500 mt-1">Unveil the Finest Selection of High-End Vehicles</p>
          </div>
          {selectedBrand ? (
            <button onClick={() => setSelectedBrand('')} className="text-xs font-bold text-ardo-orange flex items-center gap-1">
              <RotateCcw className="w-3.5 h-3.5" /> Show All Brands
            </button>
          ) : (
            <span className="text-xs font-bold text-slate-400">Show All Brands →</span>
          )}
        </div>

        {/* Horizontal Brand Vector Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          {brands.map((b, i) => {
            const isSelected = selectedBrand.toLowerCase() === b.name.toLowerCase();
            return (
              <button
                key={i}
                onClick={() => handleBrandClick(b.name)}
                className={`p-4 rounded-2xl border transition-all flex flex-col items-center justify-center gap-2 group bg-white ${isSelected ? 'border-ardo-orange ring-2 ring-orange-500/20 shadow-md scale-105' : 'border-slate-200/80 hover:border-ardo-orange hover:shadow-md'}`}
              >
                <div className="w-10 h-10 flex items-center justify-center">
                  <img
                    src={b.logo}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                    alt={b.name}
                    className="w-8 h-8 object-contain group-hover:scale-110 transition-transform"
                  />
                  <div className="hidden w-10 h-10 rounded-full bg-slate-900 text-white font-black text-xs items-center justify-center">
                    {b.name.substring(0, 2).toUpperCase()}
                  </div>
                </div>
                <span className={`text-xs font-extrabold ${isSelected ? 'text-ardo-orange' : 'text-slate-700'}`}>{b.name}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* MOST SEARCHED VEHICLES GRID */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-ardo-navy">Most Searched Vehicles</h2>
            <p className="text-xs text-slate-500 mt-1">The world's leading car brands available across Nigeria</p>
          </div>

          <Link to="/local-cars" className="text-xs font-black text-ardo-orange hover:underline">
            View All Marketplace Cars →
          </Link>
        </div>

        {loading ? (
          <Spinner size="lg" />
        ) : filteredVehicles.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200 space-y-3">
            <p className="text-base font-bold text-slate-800">No vehicles found matching your criteria</p>
            <Button variant="orange" size="sm" onClick={resetFilters}>Reset All Filters</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map(vehicle => (
              <CarCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
        )}

        {/* Bottom Load More Button */}
        <div className="text-center pt-4">
          <Button variant="navy" size="lg" className="rounded-full px-8 font-black" onClick={() => navigate('/local-cars')}>
            🔄 Load More Cars
          </Button>
        </div>
      </section>

      {/* SELL YOUR CAR PROMO BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-ardo-navy text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-xl">
            <span className="text-xs font-black uppercase text-ardo-orange tracking-wider">Dealer & Individual Seller Portal</span>
            <h2 className="text-3xl font-black">Receive a Competitive Offer / Sell Your Car To Us Today</h2>
            <p className="text-slate-300 text-xs sm:text-sm">
              Approved automobile dealers and vehicle owners can register to publish listings directly to verified buyers nationwide.
            </p>
            <div className="pt-2">
              <Button variant="orange" size="lg" className="rounded-full font-black" onClick={() => navigate('/register')}>
                List Your Vehicle Now →
              </Button>
            </div>
          </div>

          <div className="w-full md:w-80">
            <img
              src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&auto=format&fit=crop&q=80"
              alt="Sell car promo"
              className="w-full h-48 object-cover rounded-2xl border border-slate-700 shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* BROWSE BY TYPE / BODY CATEGORIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <h2 className="text-2xl font-black text-ardo-navy">Browse by Body Type</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {bodyTypes.map((bt, i) => (
            <div
              key={i}
              onClick={() => handleBodyTypeClick(bt.name)}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="h-32 overflow-hidden bg-slate-100">
                <img src={bt.image} alt={bt.name} className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500" />
              </div>
              <div className="p-4">
                <h4 className="font-black text-slate-900 text-sm group-hover:text-ardo-orange">{bt.name}</h4>
                <p className="text-xs text-slate-400 font-semibold mt-0.5">{bt.count}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXCLUSIVE PLATFORM OWNER IMPORT CARS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="bg-gradient-to-r from-ardo-navy via-slate-900 to-ardo-navyDark text-white p-8 rounded-3xl border border-slate-800 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-ardo-orange/20 text-ardo-orange text-xs font-black uppercase">
              <ShieldCheck className="w-4 h-4" /> Platform Owner Exclusive
            </span>
            <h3 className="text-2xl font-black">Direct Import Vehicles Section</h3>
            <p className="text-xs text-slate-300">Controlled exclusively by the platform admin. Third-party sellers cannot post here.</p>
          </div>
          <Button variant="gold" onClick={() => setImportModalOpen(true)}>Request Custom Import</Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {importVehicles.slice(0, 3).map(v => (
            <CarCard key={v.id} vehicle={v} />
          ))}
        </div>
      </section>

      <ImportRequestModal isOpen={importModalOpen} onClose={() => setImportModalOpen(false)} />
    </div>
  );
};
