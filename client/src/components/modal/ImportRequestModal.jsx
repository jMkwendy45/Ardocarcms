import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import api from '../../services/api';

export const ImportRequestModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({ name: '', phone: '', email: '', make: '', model: '', year: '2022+', budget: '', colour: '', requirements: '' });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/import-cars/request', form);
      setSuccess(true);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to submit request');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Request a Custom Vehicle Import (Platform Admin Only)">
      {success ? (
        <div className="text-center py-6 space-y-3">
          <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto text-xl font-bold">✓</div>
          <h4 className="text-lg font-bold text-slate-900">Custom Import Request Sent!</h4>
          <p className="text-xs text-slate-500">The platform owner import desk has received your request and will contact you directly with sourcing quotes and shipping schedules.</p>
          <Button variant="outline" className="w-full mt-4" onClick={onClose}>Close Window</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Your Name" required placeholder="John Doe" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            <Input label="Phone Number" required placeholder="+234 800 000 0000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          </div>
          <Input label="Email" type="email" placeholder="john@gmail.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
          <div className="grid grid-cols-2 gap-3">
            <Input label="Make" required placeholder="e.g. Porsche" value={form.make} onChange={e => setForm({ ...form, make: e.target.value })} />
            <Input label="Model" required placeholder="e.g. Cayenne" value={form.model} onChange={e => setForm({ ...form, model: e.target.value })} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Input label="Year Range" placeholder="e.g. 2023 - 2024" value={form.year} onChange={e => setForm({ ...form, year: e.target.value })} />
            <Input label="Target Budget (₦)" placeholder="e.g. ₦120,000,000" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">Additional Requirements</label>
            <textarea className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-brand-600 h-20" placeholder="Preferred trim, color, specific packages..." value={form.requirements} onChange={e => setForm({ ...form, requirements: e.target.value })} />
          </div>
          <Button variant="gold" className="w-full" disabled={submitting}>
            {submitting ? 'Submitting Request...' : 'Submit Custom Import Request'}
          </Button>
        </form>
      )}
    </Modal>
  );
};
