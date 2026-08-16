import React, { useState, useEffect } from 'react';
import { ShieldCheck, Users, Building2, Car, Globe, MessageSquare, AlertOctagon, PlusCircle, Check, X, Trash2 } from 'lucide-react';
import api, { formatPrice } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { StatCard } from '../components/common/StatCard';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Modal } from '../components/ui/Modal';
import { Spinner } from '../components/ui/Spinner';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [businesses, setBusinesses] = useState([]);
  const [importCars, setImportCars] = useState([]);
  const [importReqs, setImportReqs] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState('businesses'); // 'businesses' | 'import-cars' | 'import-requests' | 'reports'
  const [importModalOpen, setImportModalOpen] = useState(false);

  // Exclusive Import Car Form
  const [importForm, setImportForm] = useState({
    make: '', model: '', year: 2024, price: '', mileage: 0, condition: 'Brand New', transmission: 'Automatic', fuelType: 'Petrol', bodyType: 'SUV', colour: 'Crayon Grey', location: 'Stuttgart, Germany', countryOfOrigin: 'Germany', importStatus: 'In Transit', estimatedArrival: 'Estimated 10-14 days', description: 'Platform Owner Direct Import vehicle with verified paperwork.', features: 'Full Carbon Package, Panoramic Glass, Sport Chrono'
  });
  const [selectedImages, setSelectedImages] = useState([]);
  const [uploading, setUploading] = useState(false);

  const fetchAdminData = () => {
    setLoading(true);
    Promise.all([
      api.get('/admin/stats'),
      api.get('/admin/businesses'),
      api.get('/import-cars'),
      api.get('/admin/import-requests'),
      api.get('/admin/reports')
    ]).then(([sRes, bRes, iRes, rRes, repRes]) => {
      setStats(sRes.data.stats);
      setBusinesses(bRes.data.businesses);
      setImportCars(iRes.data.vehicles);
      setImportReqs(rRes.data.importRequests);
      setReports(repRes.data.reports);
    }).catch(err => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  const handleStatusChange = async (bizId, status) => {
    try {
      await api.patch(`/admin/businesses/${bizId}/status`, { verificationStatus: status, status: status === 'APPROVED' ? 'APPROVED' : 'SUSPENDED' });
      fetchAdminData();
    } catch (err) {
      alert('Failed to update business status');
    }
  };

  const handleImageUpload = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const data = new FormData();
    for (let f of files) data.append('images', f);

    setUploading(true);
    try {
      const res = await api.post('/vehicles/upload-images', data, { headers: { 'Content-Type': 'multipart/form-data' } });
      setSelectedImages(prev => [...prev, ...res.data.imageUrls]);
    } catch (err) {
      alert('Image upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleAddImportSubmit = async (e) => {
    e.preventDefault();
    if (selectedImages.length === 0) {
      alert('Please upload at least one image.');
      return;
    }

    try {
      await api.post('/import-cars', {
        ...importForm,
        features: importForm.features.split(',').map(s => s.trim()),
        images: selectedImages
      });
      setImportModalOpen(false);
      setSelectedImages([]);
      fetchAdminData();
      alert('Exclusive Import Vehicle created by Admin successfully!');
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to create import vehicle');
    }
  };

  const deleteImportCar = async (id) => {
    if (!confirm('Delete this imported vehicle listing?')) return;
    try {
      await api.delete(`/import-cars/${id}`);
      fetchAdminData();
    } catch (err) {
      alert('Failed to delete import vehicle');
    }
  };

  if (!user || user.role !== 'ADMIN') {
    return <div className="p-12 text-center text-slate-500 font-bold">Access restricted to Platform Admin.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Admin Header */}
      <div className="bg-slate-950 text-white p-6 rounded-3xl border border-slate-800 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase">
            <ShieldCheck className="w-4 h-4" /> Platform Control Center
          </span>
          <h1 className="text-2xl font-extrabold tracking-tight mt-1">Platform Admin Management Panel</h1>
          <p className="text-xs text-slate-400">Full control over dealerships, vehicle approvals, exclusive import marketplace, and reports.</p>
        </div>

        <Button variant="gold" onClick={() => setImportModalOpen(true)}>
          <PlusCircle className="w-4 h-4" /> Add Exclusive Import Car
        </Button>
      </div>

      {/* Metrics */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <StatCard title="Registered Businesses" value={stats.totalBusinesses} icon={Building2} color="brand" subtext={`${stats.pendingBusinesses} Pending Approval`} />
          <StatCard title="Import Vehicles" value={stats.totalImportVehicles} icon={Globe} color="amber" subtext="Controlled by Admin" />
          <StatCard title="Import Requests" value={stats.totalImportRequests} icon={MessageSquare} color="purple" />
          <StatCard title="Pending Reports" value={stats.pendingReports} icon={AlertOctagon} color="rose" />
        </div>
      )}

      {/* Tabs */}
      <div className="space-y-4">
        <div className="flex border-b border-slate-200 gap-6 text-sm font-bold text-slate-500 overflow-x-auto">
          <button onClick={() => setActiveTab('businesses')} className={`pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === 'businesses' ? 'border-brand-600 text-brand-600' : 'border-transparent hover:text-slate-900'}`}>
            Dealer Management ({businesses.length})
          </button>
          <button onClick={() => setActiveTab('import-cars')} className={`pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === 'import-cars' ? 'border-amber-600 text-amber-600' : 'border-transparent hover:text-slate-900'}`}>
            Exclusive Import Cars ({importCars.length})
          </button>
          <button onClick={() => setActiveTab('import-requests')} className={`pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === 'import-requests' ? 'border-brand-600 text-brand-600' : 'border-transparent hover:text-slate-900'}`}>
            Customer Custom Import Requests ({importReqs.length})
          </button>
          <button onClick={() => setActiveTab('reports')} className={`pb-3 border-b-2 transition-all whitespace-nowrap ${activeTab === 'reports' ? 'border-rose-600 text-rose-600' : 'border-transparent hover:text-slate-900'}`}>
            Listing Moderation Reports ({reports.length})
          </button>
        </div>

        {loading ? (
          <Spinner size="lg" />
        ) : activeTab === 'businesses' ? (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-400 uppercase">
                  <th className="p-4">Business / Dealer</th>
                  <th className="p-4">Contact</th>
                  <th className="p-4">Total Cars</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {businesses.map(b => (
                  <tr key={b.id} className="hover:bg-slate-50/50">
                    <td className="p-4 font-bold text-slate-900">
                      {b.businessName}
                      <span className="text-xs text-slate-400 font-normal block">{b.businessAddress}</span>
                    </td>
                    <td className="p-4 text-xs font-semibold text-slate-600">{b.email}<br />{b.phone}</td>
                    <td className="p-4 font-bold text-slate-900">{b.totalCars}</td>
                    <td className="p-4">
                      <Badge variant={b.verificationStatus === 'APPROVED' ? 'success' : 'warning'}>{b.verificationStatus}</Badge>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      {b.verificationStatus !== 'APPROVED' && (
                        <Button variant="primary" size="sm" onClick={() => handleStatusChange(b.id, 'APPROVED')}>
                          <Check className="w-4 h-4" /> Approve
                        </Button>
                      )}
                      <Button variant="ghost" size="sm" onClick={() => handleStatusChange(b.id, 'REJECTED')} className="text-rose-600">
                        <X className="w-4 h-4" /> Suspend
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : activeTab === 'import-cars' ? (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-400 uppercase">
                  <th className="p-4">Import Vehicle</th>
                  <th className="p-4">Origin / Status</th>
                  <th className="p-4">Price</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {importCars.map(v => (
                  <tr key={v.id} className="hover:bg-slate-50/50">
                    <td className="p-4 flex items-center gap-3">
                      <img src={v.images[0]} alt={v.model} className="w-14 h-10 object-cover rounded-lg border border-slate-200" />
                      <div>
                        <span className="font-bold text-slate-900 block">{v.year} {v.make} {v.model}</span>
                        <span className="text-xs text-slate-400">{v.location}</span>
                      </div>
                    </td>
                    <td className="p-4 text-xs font-semibold text-slate-700">
                      <span className="block font-bold text-amber-700">{v.countryOfOrigin}</span>
                      {v.importStatus}
                    </td>
                    <td className="p-4 font-extrabold text-slate-900">{formatPrice(v.price)}</td>
                    <td className="p-4 text-right">
                      <Button variant="ghost" size="sm" onClick={() => deleteImportCar(v.id)} className="text-rose-600">
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : activeTab === 'import-requests' ? (
          <div className="space-y-3">
            {importReqs.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 font-medium">No custom import requests received yet.</div>
            ) : (
              importReqs.map(r => (
                <div key={r.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-900">{r.name} ({r.phone})</h4>
                      <p className="text-xs text-slate-500">Requested: <span className="font-bold text-slate-900">{r.year} {r.make} {r.model}</span> • Budget: {r.budget}</p>
                    </div>
                    <Badge variant="gold">CUSTOM IMPORT REQUEST</Badge>
                  </div>
                  {r.requirements && <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">{r.requirements}</p>}
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-3">
            {reports.length === 0 ? (
              <div className="p-8 text-center bg-white rounded-2xl border border-slate-200 text-slate-500 font-medium">No listing moderation reports.</div>
            ) : (
              reports.map(rep => (
                <div key={rep.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-900">{rep.vehicleTitle}</h4>
                      <p className="text-xs text-rose-600 font-bold">Reason: {rep.reason}</p>
                    </div>
                    <Badge variant="danger">{rep.status}</Badge>
                  </div>
                  <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-100">{rep.description}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Add Exclusive Import Car Modal (ADMIN ONLY) */}
      <Modal isOpen={importModalOpen} onClose={() => setImportModalOpen(false)} title="Add Platform Owner Exclusive Import Vehicle" maxWidth="max-w-2xl">
        <form onSubmit={handleAddImportSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Make" required placeholder="Porsche" value={importForm.make} onChange={e => setImportForm({ ...importForm, make: e.target.value })} />
            <Input label="Model" required placeholder="Cayenne Coupe Turbo GT" value={importForm.model} onChange={e => setImportForm({ ...importForm, model: e.target.value })} />
          </div>

          <div className="grid grid-cols-3 gap-3">
            <Input label="Year" type="number" required value={importForm.year} onChange={e => setImportForm({ ...importForm, year: e.target.value })} />
            <Input label="Price (₦)" type="number" required placeholder="140000000" value={importForm.price} onChange={e => setImportForm({ ...importForm, price: e.target.value })} />
            <Input label="Country of Origin" required placeholder="Germany" value={importForm.countryOfOrigin} onChange={e => setImportForm({ ...importForm, countryOfOrigin: e.target.value })} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Select label="Import Status" value={importForm.importStatus} onChange={e => setImportForm({ ...importForm, importStatus: e.target.value })} options={['In Transit', 'Ready for Shipping', 'Cleared at Port', 'Ready for Pickup']} />
            <Input label="Estimated Arrival" placeholder="Arriving in 5 days" value={importForm.estimatedArrival} onChange={e => setImportForm({ ...importForm, estimatedArrival: e.target.value })} />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">Vehicle Images</label>
            <input type="file" multiple accept="image/*" onChange={handleImageUpload} className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-amber-50 file:text-amber-700" />
            {uploading && <p className="text-xs text-amber-600 font-bold mt-1">Uploading...</p>}
            {selectedImages.length > 0 && (
              <div className="flex gap-2 mt-3 overflow-x-auto">
                {selectedImages.map((img, i) => (
                  <img key={i} src={img} alt="Import upload preview" className="w-16 h-12 object-cover rounded-lg border border-slate-200" />
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">Description</label>
            <textarea className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-brand-600 h-20" value={importForm.description} onChange={e => setImportForm({ ...importForm, description: e.target.value })} required />
          </div>

          <Button variant="gold" className="w-full" disabled={uploading}>
            Publish Platform Owner Import Vehicle
          </Button>
        </form>
      </Modal>
    </div>
  );
};
