import React, { useState, useEffect } from 'react';
import { PlusCircle, Car, Eye, MessageSquare, CheckCircle, Clock, Trash2, Edit, AlertTriangle } from 'lucide-react';
import api, { formatPrice } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { StatCard } from '../components/common/StatCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Modal } from '../components/ui/Modal';
import { Spinner } from '../components/ui/Spinner';

export const BusinessDashboard = () => {
  const { user } = useAuth();
  const [vehicles, setVehicles] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('inventory'); // 'inventory' | 'enquiries'
  const [modalOpen, setModalOpen] = useState(false);

  // Add Car Form State
  const [carForm, setCarForm] = useState({
    make: '', model: '', year: 2022, price: '', mileage: '', condition: 'Foreign Used', transmission: 'Automatic', fuelType: 'Petrol', bodyType: 'Sedan', colour: 'Black', location: 'Lagos', description: '', features: 'AC, Leather seats, Sunroof, Reverse camera'
  });
  const [selectedImages, setSelectedImages] = useState([]);
  const [uploading, setUploading] = useState(false);

  const fetchDashboardData = () => {
    setLoading(true);
    Promise.all([
      api.get('/vehicles/my/listings'),
      api.get('/enquiries/business')
    ]).then(([vRes, eRes]) => {
      setVehicles(vRes.data.vehicles);
      setEnquiries(eRes.data.enquiries);
    }).catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const data = new FormData();
    for (let f of files) {
      data.append('images', f);
    }

    setUploading(true);
    try {
      const res = await api.post('/vehicles/upload-images', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSelectedImages(prev => [...prev, ...res.data.imageUrls]);
    } catch (err) {
      alert('Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleAddCarSubmit = async (e) => {
    e.preventDefault();
    if (selectedImages.length === 0) {
      alert('Please upload at least one vehicle image.');
      return;
    }

    try {
      await api.post('/vehicles', {
        ...carForm,
        listingType: 'LOCAL', // Business users can ONLY upload local cars
        features: carForm.features.split(',').map(s => s.trim()),
        images: selectedImages
      });
      setModalOpen(false);
      setSelectedImages([]);
      fetchDashboardData();
      alert('Vehicle listing published successfully!');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to publish vehicle listing.');
    }
  };

  const toggleSold = async (vehicleId, currentStatus) => {
    const nextStatus = currentStatus === 'SOLD' ? 'PUBLISHED' : 'SOLD';
    try {
      await api.patch(`/vehicles/${vehicleId}/status`, { status: nextStatus });
      fetchDashboardData();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  const deleteCar = async (vehicleId) => {
    if (!confirm('Are you sure you want to delete this vehicle listing?')) return;
    try {
      await api.delete(`/vehicles/${vehicleId}`);
      fetchDashboardData();
    } catch (err) {
      alert('Failed to delete vehicle');
    }
  };

  if (!user || user.role !== 'BUSINESS') {
    return <div className="p-12 text-center text-slate-500 font-bold">Access restricted to business dealer accounts.</div>;
  }

  const activeCount = vehicles.filter(v => v.status === 'PUBLISHED').length;
  const soldCount = vehicles.filter(v => v.status === 'SOLD').length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Business Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-extrabold text-slate-900">{user.businessName || user.name}</h1>
            {user.verificationStatus === 'APPROVED' ? (
              <Badge variant="success">Verified Dealer</Badge>
            ) : (
              <Badge variant="warning">Verification Pending</Badge>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-1">Manage your local inventory, customer enquiries, and dealership profile.</p>
        </div>

        {user.verificationStatus === 'APPROVED' ? (
          <Button variant="primary" onClick={() => setModalOpen(true)}>
            <PlusCircle className="w-4 h-4" /> Upload Local Vehicle
          </Button>
        ) : (
          <div className="p-3 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-xl font-medium flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600" /> Account pending admin verification before listing vehicles.
          </div>
        )}
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <StatCard title="Total Vehicles" value={vehicles.length} icon={Car} color="brand" />
        <StatCard title="Active Listings" value={activeCount} icon={CheckCircle} color="emerald" />
        <StatCard title="Cars Sold" value={soldCount} icon={Clock} color="purple" />
        <StatCard title="Customer Enquiries" value={enquiries.length} icon={MessageSquare} color="amber" />
      </div>

      {/* Tabs & Content */}
      <div className="space-y-4">
        <div className="flex border-b border-slate-200 gap-6 text-sm font-bold text-slate-500">
          <button onClick={() => setActiveTab('inventory')} className={`pb-3 border-b-2 transition-all ${activeTab === 'inventory' ? 'border-brand-600 text-brand-600' : 'border-transparent hover:text-slate-900'}`}>
            My Vehicle Inventory ({vehicles.length})
          </button>
          <button onClick={() => setActiveTab('enquiries')} className={`pb-3 border-b-2 transition-all ${activeTab === 'enquiries' ? 'border-brand-600 text-brand-600' : 'border-transparent hover:text-slate-900'}`}>
            Customer Enquiries ({enquiries.length})
          </button>
        </div>

        {loading ? (
          <Spinner size="lg" />
        ) : activeTab === 'inventory' ? (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-400 uppercase">
                  <th className="p-4">Vehicle</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">Condition</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {vehicles.length === 0 ? (
                  <tr><td colSpan="5" className="p-8 text-center text-slate-500 font-medium">No vehicles listed yet. Click 'Upload Local Vehicle' to add cars.</td></tr>
                ) : (
                  vehicles.map(v => (
                    <tr key={v.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-4 flex items-center gap-3">
                        <img src={v.images[0]} alt={v.model} className="w-14 h-10 object-cover rounded-lg border border-slate-200" />
                        <div>
                          <span className="font-bold text-slate-900 block">{v.year} {v.make} {v.model}</span>
                          <span className="text-xs text-slate-400">{v.mileage?.toLocaleString()} km • {v.transmission}</span>
                        </div>
                      </td>
                      <td className="p-4 font-extrabold text-slate-900">{formatPrice(v.price)}</td>
                      <td className="p-4 font-semibold text-slate-700">{v.condition}</td>
                      <td className="p-4">
                        <Badge variant={v.status === 'SOLD' ? 'danger' : 'success'}>{v.status}</Badge>
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <Button variant="outline" size="sm" onClick={() => toggleSold(v.id, v.status)}>
                          {v.status === 'SOLD' ? 'Mark Available' : 'Mark Sold'}
                        </Button>
                        <Button variant="ghost" size="sm" onClick={() => deleteCar(v.id)} className="text-rose-600">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="space-y-3">
            {enquiries.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 font-medium">No customer inquiries received yet.</div>
            ) : (
              enquiries.map(e => (
                <div key={e.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-900 text-base">{e.customerName}</h4>
                      <p className="text-xs text-slate-400 font-semibold">{e.customerPhone} • {e.customerEmail}</p>
                    </div>
                    <Badge variant="brand">{e.vehicleTitle}</Badge>
                  </div>
                  <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">{e.message}</p>
                  <span className="text-[10px] text-slate-400 font-semibold block text-right">{new Date(e.createdAt).toLocaleString()}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Add Car Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Upload Local Car Listing (Business Dealer)" maxWidth="max-w-2xl">
        <form onSubmit={handleAddCarSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Make" required placeholder="e.g. Toyota" value={carForm.make} onChange={e => setCarForm({ ...carForm, make: e.target.value })} />
            <Input label="Model" required placeholder="e.g. Camry XSE" value={carForm.model} onChange={e => setCarForm({ ...carForm, model: e.target.value })} />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Input label="Year" type="number" required value={carForm.year} onChange={e => setCarForm({ ...carForm, year: e.target.value })} />
            <Input label="Price (₦)" type="number" required placeholder="28000000" value={carForm.price} onChange={e => setCarForm({ ...carForm, price: e.target.value })} />
            <Input label="Mileage (km)" type="number" required placeholder="45000" value={carForm.mileage} onChange={e => setCarForm({ ...carForm, mileage: e.target.value })} />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Select label="Condition" value={carForm.condition} onChange={e => setCarForm({ ...carForm, condition: e.target.value })} options={['Foreign Used', 'Nigerian Used', 'Brand New']} />
            <Select label="Transmission" value={carForm.transmission} onChange={e => setCarForm({ ...carForm, transmission: e.target.value })} options={['Automatic', 'Manual']} />
            <Select label="Fuel Type" value={carForm.fuelType} onChange={e => setCarForm({ ...carForm, fuelType: e.target.value })} options={['Petrol', 'Diesel', 'Electric', 'Hybrid']} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input label="Location" required placeholder="Lagos" value={carForm.location} onChange={e => setCarForm({ ...carForm, location: e.target.value })} />
            <Input label="Colour" placeholder="Black" value={carForm.colour} onChange={e => setCarForm({ ...carForm, colour: e.target.value })} />
          </div>

          {/* Image Upload Area */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">Vehicle Images (Automated Compression)</label>
            <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100" />
            
            {uploading && <p className="text-xs text-brand-600 font-bold mt-1">Compressing & Uploading Images...</p>}

            {selectedImages.length > 0 && (
              <div className="flex gap-2 mt-3 overflow-x-auto">
                {selectedImages.map((img, i) => (
                  <img key={i} src={img} alt="Upload preview" className="w-16 h-12 object-cover rounded-lg border border-slate-200" />
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">Description</label>
            <textarea className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-brand-600 h-20" placeholder="Describe vehicle condition, duty payment status..." value={carForm.description} onChange={e => setCarForm({ ...carForm, description: e.target.value })} required />
          </div>

          <Button variant="primary" className="w-full" disabled={uploading}>
            Publish Local Car Listing
          </Button>
        </form>
      </Modal>
    </div>
  );
};
