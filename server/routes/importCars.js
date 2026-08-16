const express = require('express');
const db = require('../database/db');
const { authenticateToken, requireRole } = require('../middleware/auth');

const router = express.Router();

// Helper to populate vehicle
const populateImportVehicle = (vehicle) => {
  return {
    ...vehicle,
    seller: {
      id: 'u-admin-1',
      name: 'Platform Owner',
      businessName: 'Ardo Exclusive Import Direct',
      businessLogo: 'https://images.unsplash.com/photo-1549923746-c502d488b3ea?w=150&auto=format&fit=crop&q=80',
      verificationStatus: 'APPROVED',
      phone: '+2348012345678'
    }
  };
};

// GET /api/import-cars - Public access to browse platform owner's imported cars
router.get('/', (req, res) => {
  let list = db.data.vehicles.filter(v => v.listingType === 'IMPORT' && v.status === 'PUBLISHED');

  const { search, countryOfOrigin, importStatus, minPrice, maxPrice, sort } = req.query;

  if (search) {
    const q = search.toLowerCase();
    list = list.filter(v => 
      v.make.toLowerCase().includes(q) ||
      v.model.toLowerCase().includes(q) ||
      (v.countryOfOrigin && v.countryOfOrigin.toLowerCase().includes(q))
    );
  }

  if (countryOfOrigin) {
    list = list.filter(v => v.countryOfOrigin.toLowerCase().includes(countryOfOrigin.toLowerCase()));
  }

  if (importStatus) {
    list = list.filter(v => v.importStatus.toLowerCase().includes(importStatus.toLowerCase()));
  }

  if (minPrice) list = list.filter(v => v.price >= Number(minPrice));
  if (maxPrice) list = list.filter(v => v.price <= Number(maxPrice));

  if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
  else if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
  else list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return res.json({ total: list.length, vehicles: list.map(populateImportVehicle) });
});

// POST /api/import-cars - STRICTLY ADMIN ONLY! Business users receive 403 Forbidden!
router.post('/', authenticateToken, requireRole('ADMIN'), (req, res) => {
  const {
    make, model, year, price, mileage, condition, transmission, fuelType, bodyType, colour,
    location, countryOfOrigin, importStatus, estimatedArrival, description, features, images
  } = req.body;

  if (!make || !model || !year || !price) {
    return res.status(400).json({ error: 'Make, model, year, and price are required fields.' });
  }

  const newImport = {
    id: 'v-import-' + Date.now(),
    businessId: req.user.id,
    listingType: 'IMPORT', // Exclusive Import Car tag
    make,
    model,
    year: Number(year),
    price: Number(price),
    mileage: Number(mileage || 0),
    condition: condition || 'Brand New',
    transmission: transmission || 'Automatic',
    fuelType: fuelType || 'Petrol',
    bodyType: bodyType || 'SUV',
    colour: colour || 'Black',
    location: location || 'Customs Port',
    countryOfOrigin: countryOfOrigin || 'Germany',
    importStatus: importStatus || 'In Transit',
    estimatedArrival: estimatedArrival || 'Estimated 10-14 days',
    description: description || 'Platform Owner Verified Direct Import vehicle.',
    features: Array.isArray(features) ? features : [],
    images: Array.isArray(images) && images.length > 0 ? images : [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop&q=80'
    ],
    status: 'PUBLISHED',
    isFeatured: true,
    createdAt: new Date().toISOString()
  };

  db.data.vehicles.push(newImport);
  db.save();

  return res.status(201).json({
    message: 'Exclusive Imported Vehicle created successfully by Admin.',
    vehicle: populateImportVehicle(newImport)
  });
});

// PUT /api/import-cars/:id - STRICTLY ADMIN ONLY!
router.put('/:id', authenticateToken, requireRole('ADMIN'), (req, res) => {
  const vehicle = db.data.vehicles.find(v => v.id === req.params.id && v.listingType === 'IMPORT');
  if (!vehicle) {
    return res.status(404).json({ error: 'Import vehicle listing not found.' });
  }

  Object.assign(vehicle, req.body);
  db.save();

  return res.json({
    message: 'Import vehicle updated successfully.',
    vehicle: populateImportVehicle(vehicle)
  });
});

// DELETE /api/import-cars/:id - STRICTLY ADMIN ONLY!
router.delete('/:id', authenticateToken, requireRole('ADMIN'), (req, res) => {
  const idx = db.data.vehicles.findIndex(v => v.id === req.params.id && v.listingType === 'IMPORT');
  if (idx === -1) {
    return res.status(404).json({ error: 'Import vehicle listing not found.' });
  }

  db.data.vehicles.splice(idx, 1);
  db.save();
  return res.json({ message: 'Import vehicle listing deleted successfully.' });
});

// POST /api/import-cars/request - Customer submit custom import request
router.post('/request', (req, res) => {
  const { name, phone, email, make, model, year, budget, colour, requirements } = req.body;

  if (!name || !phone || !make || !model) {
    return res.status(400).json({ error: 'Name, phone number, car make, and model are required.' });
  }

  const importReq = {
    id: 'req-imp-' + Date.now(),
    name,
    phone,
    email: email || '',
    make,
    model,
    year: year || '2022+',
    budget: budget || 'Not specified',
    colour: colour || 'Any',
    requirements: requirements || '',
    status: 'NEW',
    createdAt: new Date().toISOString()
  };

  db.data.importRequests.push(importReq);
  db.save();

  return res.status(201).json({
    message: 'Your custom car import request has been submitted successfully to the Platform Owner. Our import team will contact you shortly.',
    request: importReq
  });
});

module.exports = router;
