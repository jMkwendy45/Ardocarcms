const express = require('express');
const db = require('../database/db');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Enforce ADMIN role for all routes in this router
router.use(authenticateToken, requireRole('ADMIN'));

// GET /api/admin/stats - Overview metrics
router.get('/stats', (req, res) => {
  const users = db.data.users;
  const vehicles = db.data.vehicles;
  const enquiries = db.data.enquiries;
  const importReqs = db.data.importRequests;
  const reports = db.data.reports;

  const totalCustomers = users.filter(u => u.role === 'CUSTOMER').length;
  const totalBusinesses = users.filter(u => u.role === 'BUSINESS').length;
  const pendingBusinesses = users.filter(u => u.role === 'BUSINESS' && u.verificationStatus === 'PENDING').length;
  const totalLocalVehicles = vehicles.filter(v => v.listingType === 'LOCAL').length;
  const totalImportVehicles = vehicles.filter(v => v.listingType === 'IMPORT').length;
  const totalEnquiries = enquiries.length;
  const totalImportRequests = importReqs.length;
  const pendingReports = reports.filter(r => r.status === 'PENDING').length;

  return res.json({
    stats: {
      totalCustomers,
      totalBusinesses,
      pendingBusinesses,
      totalLocalVehicles,
      totalImportVehicles,
      totalEnquiries,
      totalImportRequests,
      pendingReports
    }
  });
});

// GET /api/admin/businesses - List businesses
router.get('/businesses', (req, res) => {
  const businesses = db.data.users.filter(u => u.role === 'BUSINESS').map(u => {
    const carCount = db.data.vehicles.filter(v => v.businessId === u.id).length;
    const { password, ...clean } = u;
    return { ...clean, totalCars: carCount };
  });

  return res.json({ businesses });
});

// PATCH /api/admin/businesses/:id/status - Approve / Reject / Suspend dealer
router.patch('/businesses/:id/status', (req, res) => {
  const user = db.data.users.find(u => u.id === req.params.id && u.role === 'BUSINESS');
  if (!user) return res.status(404).json({ error: 'Business account not found.' });

  const { verificationStatus, status } = req.body;
  if (verificationStatus) user.verificationStatus = verificationStatus;
  if (status) user.status = status;

  db.save();
  return res.json({ message: 'Business status updated successfully.', business: user });
});

// GET /api/admin/customers - List customer accounts
router.get('/customers', (req, res) => {
  const customers = db.data.users.filter(u => u.role === 'CUSTOMER').map(u => {
    const { password, ...clean } = u;
    return clean;
  });
  return res.json({ customers });
});

// GET /api/admin/import-requests - View custom import requests
router.get('/import-requests', (req, res) => {
  const reqs = db.data.importRequests.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return res.json({ importRequests: reqs });
});

// PATCH /api/admin/import-requests/:id/status - Update import request status
router.patch('/import-requests/:id/status', (req, res) => {
  const item = db.data.importRequests.find(r => r.id === req.params.id);
  if (!item) return res.status(404).json({ error: 'Import request not found' });

  const { status } = req.body;
  if (status) item.status = status;
  db.save();

  return res.json({ message: 'Import request updated.', importRequest: item });
});

// GET /api/admin/reports - View listing reports
router.get('/reports', (req, res) => {
  const reports = db.data.reports.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return res.json({ reports });
});

// PATCH /api/admin/reports/:id/status - Resolve report
router.patch('/reports/:id/status', (req, res) => {
  const report = db.data.reports.find(r => r.id === req.params.id);
  if (!report) return res.status(404).json({ error: 'Report not found' });

  const { status } = req.body;
  if (status) report.status = status;
  db.save();

  return res.json({ message: 'Report status updated.', report });
});

module.exports = router;
