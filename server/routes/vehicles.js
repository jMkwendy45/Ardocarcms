const express = require('express');
const db = require('../database/db');
const { authenticateToken, requireRole } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Helper to sanitize & populate vehicle seller details
const populateVehicle = (vehicle) => {
  const seller = db.data.users.find(u => u.id === vehicle.businessId);
  return {
    ...vehicle,
    seller: seller
      ? {
          id: seller.id,
          name: seller.name,
          businessName: seller.businessName || 'Private Seller',
          businessLogo: seller.businessLogo || '',
          businessAddress: seller.businessAddress || seller.location || 'Lagos',
          phone: seller.phone || '+2348000000000',
          whatsapp: seller.whatsapp || seller.phone || '+2348000000000',
          facebook: seller.facebook || 'ardocarsng',
          instagram: seller.instagram || 'ardocars_official',
          verificationStatus: seller.verificationStatus || 'APPROVED'
        }
      : {
          businessName: 'Ardo Platform Owner',
          phone: '+2348012345678',
          whatsapp: '+2348012345678',
          facebook: 'ardocarsng',
          instagram: 'ardocars_official',
          verificationStatus: 'APPROVED'
        }
  };
};

// GET /api/vehicles/local - Public Search & Filter Local Cars
router.get('/local', (req, res) => {
  let list = db.data.vehicles.filter(v => v.listingType === 'LOCAL' && v.status === 'PUBLISHED');

  const { search, make, model, minPrice, maxPrice, minYear, maxYear, condition, transmission, fuelType, bodyType, location, sort } = req.query;

  if (search) {
    const q = search.toLowerCase();
    list = list.filter(v => 
      v.make.toLowerCase().includes(q) ||
      v.model.toLowerCase().includes(q) ||
      (v.description && v.description.toLowerCase().includes(q)) ||
      (v.location && v.location.toLowerCase().includes(q))
    );
  }

  if (make) list = list.filter(v => v.make.toLowerCase() === make.toLowerCase());
  if (model) list = list.filter(v => v.model.toLowerCase() === model.toLowerCase());
  if (condition) list = list.filter(v => v.condition.toLowerCase() === condition.toLowerCase());
  if (transmission) list = list.filter(v => v.transmission.toLowerCase() === transmission.toLowerCase());
  if (fuelType) list = list.filter(v => v.fuelType.toLowerCase() === fuelType.toLowerCase());
  if (bodyType) list = list.filter(v => v.bodyType.toLowerCase() === bodyType.toLowerCase());
  if (location) list = list.filter(v => v.location.toLowerCase().includes(location.toLowerCase()));

  if (minPrice) list = list.filter(v => v.price >= Number(minPrice));
  if (maxPrice) list = list.filter(v => v.price <= Number(maxPrice));
  if (minYear) list = list.filter(v => v.year >= Number(minYear));
  if (maxYear) list = list.filter(v => v.year <= Number(maxYear));

  // Sorting
  if (sort === 'price_asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (sort === 'price_desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (sort === 'year_desc') {
    list.sort((a, b) => b.year - a.year);
  } else if (sort === 'mileage_asc') {
    list.sort((a, b) => a.mileage - b.mileage);
  } else {
    // Default newest
    list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  const populated = list.map(populateVehicle);
  return res.json({ total: populated.length, vehicles: populated });
});

// GET /api/vehicles/featured
router.get('/featured', (req, res) => {
  const featured = db.data.vehicles
    .filter(v => v.isFeatured && v.status === 'PUBLISHED')
    .map(populateVehicle);
  return res.json({ vehicles: featured });
});

// GET /api/vehicles/:id - Vehicle Details
router.get('/:id', (req, res) => {
  const vehicle = db.data.vehicles.find(v => v.id === req.params.id);
  if (!vehicle) {
    return res.status(404).json({ error: 'Vehicle not found.' });
  }

  return res.json({ vehicle: populateVehicle(vehicle) });
});

// POST /api/vehicles/upload-images - Upload image file endpoint
router.post('/upload-images', authenticateToken, upload.array('images', 8), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ error: 'No image files uploaded.' });
  }

  const urls = req.files.map(f => `/uploads/${f.filename}`);
  return res.json({ imageUrls: urls });
});

// POST /api/vehicles - Add Local Vehicle (Business / Admin)
// Note: BRD Rule 3: Business users can only upload LOCAL cars.
router.post('/', authenticateToken, requireRole('BUSINESS', 'ADMIN'), (req, res) => {
  // Check if business user is approved
  const currentUser = db.data.users.find(u => u.id === req.user.id);
  if (req.user.role === 'BUSINESS' && currentUser.verificationStatus !== 'APPROVED') {
    return res.status(403).json({
      error: 'Your business account is pending approval by the admin. You cannot publish vehicle listings yet.'
    });
  }

  const {
    make, model, year, price, mileage, condition, transmission, fuelType, bodyType, colour, location, description, features, images, listingType
  } = req.body;

  // Enforce Rule 3 & 4: Business user CANNOT create IMPORT listings via this endpoint!
  if (req.user.role !== 'ADMIN' && listingType === 'IMPORT') {
    return res.status(403).json({
      error: 'Unauthorized: Only platform admin can upload vehicles to the Import Cars section.'
    });
  }

  if (!make || !model || !year || !price) {
    return res.status(400).json({ error: 'Make, model, year, and price are required fields.' });
  }

  const newVehicle = {
    id: 'v-' + Date.now(),
    businessId: req.user.id,
    listingType: 'LOCAL', // Forced to LOCAL for business users
    make,
    model,
    year: Number(year),
    price: Number(price),
    mileage: Number(mileage || 0),
    condition: condition || 'Foreign Used',
    transmission: transmission || 'Automatic',
    fuelType: fuelType || 'Petrol',
    bodyType: bodyType || 'Sedan',
    colour: colour || 'Black',
    location: location || 'Lagos',
    description: description || '',
    features: Array.isArray(features) ? features : [],
    images: Array.isArray(images) && images.length > 0 ? images : [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&auto=format&fit=crop&q=80'
    ],
    status: req.user.role === 'ADMIN' ? 'PUBLISHED' : 'PUBLISHED', // Auto-publish for verified dealers / admin
    isFeatured: false,
    createdAt: new Date().toISOString()
  };

  db.data.vehicles.push(newVehicle);
  db.save();

  return res.status(201).json({
    message: 'Vehicle listing created successfully!',
    vehicle: populateVehicle(newVehicle)
  });
});

// GET /api/vehicles/my/listings - Get current dealer's listed cars
router.get('/my/listings', authenticateToken, requireRole('BUSINESS', 'ADMIN'), (req, res) => {
  const myCars = db.data.vehicles
    .filter(v => v.businessId === req.user.id)
    .map(populateVehicle);
  return res.json({ vehicles: myCars });
});

// PATCH /api/vehicles/:id/status - Toggle Sold or Update Status
router.patch('/:id/status', authenticateToken, requireRole('BUSINESS', 'ADMIN'), (req, res) => {
  const vehicle = db.data.vehicles.find(v => v.id === req.params.id);
  if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });

  if (req.user.role !== 'ADMIN' && vehicle.businessId !== req.user.id) {
    return res.status(403).json({ error: 'Unauthorized to modify this vehicle.' });
  }

  const { status } = req.body;
  if (status) vehicle.status = status;

  db.save();
  return res.json({ message: 'Vehicle status updated successfully.', vehicle: populateVehicle(vehicle) });
});

// DELETE /api/vehicles/:id - Remove Vehicle Listing
router.delete('/:id', authenticateToken, requireRole('BUSINESS', 'ADMIN'), (req, res) => {
  const idx = db.data.vehicles.findIndex(v => v.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Vehicle not found.' });

  const vehicle = db.data.vehicles[idx];
  if (req.user.role !== 'ADMIN' && vehicle.businessId !== req.user.id) {
    return res.status(403).json({ error: 'Unauthorized to delete this vehicle.' });
  }

  db.data.vehicles.splice(idx, 1);
  db.save();
  return res.json({ message: 'Vehicle deleted successfully.' });
});

// POST /api/vehicles/:id/report - Report suspicious listing
router.post('/:id/report', authenticateToken, (req, res) => {
  const { reason, description } = req.body;
  const vehicle = db.data.vehicles.find(v => v.id === req.params.id);

  if (!vehicle) return res.status(404).json({ error: 'Vehicle not found' });

  const report = {
    id: 'rep-' + Date.now(),
    customerId: req.user.id,
    customerName: req.user.name,
    vehicleId: vehicle.id,
    vehicleTitle: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
    reason: reason || 'Incorrect Information',
    description: description || '',
    status: 'PENDING',
    createdAt: new Date().toISOString()
  };

  db.data.reports.push(report);
  db.save();
  return res.status(201).json({ message: 'Report submitted successfully to platform moderators.' });
});

module.exports = router;
