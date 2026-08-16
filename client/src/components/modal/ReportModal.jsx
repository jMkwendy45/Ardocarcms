import React, { useState } from 'react';
import { Modal } from '../ui/Modal';
import { Select } from '../ui/Select';
import { Button } from '../ui/Button';
import api from '../../services/api';

export const ReportModal = ({ isOpen, onClose, vehicle }) => {
  const [reason, setReason] = useState('Incorrect Information');
  const [description, setDescription] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await api.post(`/vehicles/${vehicle.id}/report`, { reason, description });
      setSuccess(true);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to submit report. Please log in first.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Report Suspicious Vehicle Listing">
      {success ? (
        <div className="text-center py-6 space-y-3">
          <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto text-xl font-bold">!</div>
          <h4 className="text-lg font-bold text-slate-900">Listing Reported</h4>
          <p className="text-xs text-slate-500">Thank you for helping keep our marketplace safe. Platform moderators will investigate this listing immediately.</p>
          <Button variant="outline" className="w-full mt-4" onClick={onClose}>Close Window</Button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Select label="Reason for Report" value={reason} onChange={e => setReason(e.target.value)} options={['Incorrect Information', 'Scam / Suspicious Listing', 'Wrong Price', 'Duplicate Listing', 'Vehicle Already Sold', 'Inappropriate Content']} />
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-1.5">Additional Details</label>
            <textarea className="w-full bg-white border border-slate-200 rounded-xl p-3 text-sm focus:outline-none focus:border-brand-600 h-24" placeholder="Provide extra information..." value={description} onChange={e => setDescription(e.target.value)} required />
          </div>
          <Button variant="danger" className="w-full" disabled={submitting}>
            {submitting ? 'Submitting Report...' : 'Submit Report to Admin'}
          </Button>
        </form>
      )}
    </Modal>
  );
};
