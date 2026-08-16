const express = require('express');
const db = require('../database/db');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// POST /api/enquiries - Submit enquiry for a car
router.post('/', (req, res) => {
  const { vehicleId, customerName, customerPhone, customerEmail, message } = req.body;

  if (!vehicleId || !customerName || !customerPhone || !message) {
    return res.status(400).json({ error: 'Vehicle ID, your name, phone number, and message are required.' });
  }

  const vehicle = db.data.vehicles.find(v => v.id === vehicleId);
  if (!vehicle) {
    return res.status(404).json({ error: 'Target vehicle listing not found.' });
  }

  const enquiry = {
    id: 'enq-' + Date.now(),
    vehicleId: vehicle.id,
    vehicleTitle: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
    vehiclePrice: vehicle.price,
    vehicleImage: vehicle.images[0] || '',
    sellerId: vehicle.businessId,
    customerName,
    customerPhone,
    customerEmail: customerEmail || '',
    message,
    status: 'NEW',
    createdAt: new Date().toISOString()
  };

  db.data.enquiries.push(enquiry);
  db.save();

  return res.status(201).json({
    message: 'Your enquiry has been sent to the seller successfully!',
    enquiry
  });
});

// GET /api/enquiries/business - Get enquiries received by logged in Business user
router.get('/business', authenticateToken, requireRole('BUSINESS', 'ADMIN'), (req, res) => {
  let list = db.data.enquiries;
  if (req.user.role !== 'ADMIN') {
    list = list.filter(e => e.sellerId === req.user.id);
  }
  list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return res.json({ enquiries: list });
});

// PATCH /api/enquiries/:id/status - Update status of enquiry (NEW -> CONTACTED -> CLOSED)
router.patch('/:id/status', authenticateToken, requireRole('BUSINESS', 'ADMIN'), (req, res) => {
  const enquiry = db.data.enquiries.find(e => e.id === req.params.id);
  if (!enquiry) {
    return res.status(404).json({ error: 'Enquiry not found.' });
  }

  if (req.user.role !== 'ADMIN' && enquiry.sellerId !== req.user.id) {
    return res.status(403).json({ error: 'Unauthorized to update this enquiry.' });
  }

  const { status } = req.body;
  if (status) enquiry.status = status;
  db.save();

  return res.json({ message: 'Enquiry status updated.', enquiry });
});

module.exports = router;
