import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import api from '../../services/api';

export const ContactModal = ({ isOpen, onClose, vehicle }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '', message: "I'm interested in this vehicle. Please contact me." });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post('/enquiries', {
        vehicleId: vehicle.id,
        customerName: formData.name,
        customerPhone: formData.phone,
        customerEmail: formData.email,
        message: formData.message
      });
      setSuccess(true);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to submit enquiry');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Contact Seller - ${vehicle?.year} ${vehicle?.make} ${vehicle?.model}`}>
      {success ? (
        <div className="text-center py-6 space-y-3">
          <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-xl font-bold">✓</div>
          <h4 className="text-lg font-bold text-slate-900">Inquiry Submitted!</h4>
          <p className="text-xs text-slate-500">The seller has received your details and message. They will reach out to you via phone or email.</p>
          <Button variant="outline" className="w-full mt-4" onClick={onClose}>Close Window</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input label="Your Name" required placeholder="John Doe" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} />
          <Input label="Phone Number" required placeholder="+234 800 000 0000" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} />
          <Input label="Email Address" type="email" placeholder="john@gmail.com" value={formData.email} onChange={e => setFormData({ ...formData, email: e.target.value })} />
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">Message</label>
            <textarea className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-brand-600 h-24" value={formData.message} onChange={e => setFormData({ ...formData, message: e.target.value })} required />
          </div>
          <Button variant="primary" className="w-full" disabled={submitting}>
            {submitting ? 'Sending...' : 'Send Inquiry to Seller'}
          </Button>
        </form>
      )}
    </Modal>
  );
};
