const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const db = require('../database/db');
const { authenticateToken, JWT_SECRET } = require('../middleware/auth');

const router = express.Router();

// Customer Register
router.post('/register-customer', (req, res) => {
  const { name, email, phone, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Name, email, and password are required.' });
  }

  const existing = db.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ error: 'An account with this email address already exists.' });
  }

  const newUser = {
    id: 'u-cust-' + Date.now(),
    name,
    email,
    phone: phone || '',
    password: bcrypt.hashSync(password, 10),
    role: 'CUSTOMER',
    status: 'APPROVED',
    createdAt: new Date().toISOString()
  };

  db.data.users.push(newUser);
  db.save();

  const token = jwt.sign(
    { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role, status: newUser.status },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.status(201).json({
    message: 'Account created successfully',
    token,
    user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role, status: newUser.status }
  });
});

// Business Register
router.post('/register-business', (req, res) => {
  const { name, email, phone, password, businessName, businessAddress, businessDescription } = req.body;

  if (!name || !email || !password || !businessName) {
    return res.status(400).json({ error: 'Name, email, password, and business name are required.' });
  }

  const existing = db.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ error: 'An account with this email address already exists.' });
  }

  const newBusiness = {
    id: 'u-biz-' + Date.now(),
    name,
    email,
    phone: phone || '',
    password: bcrypt.hashSync(password, 10),
    role: 'BUSINESS',
    status: 'PENDING',
    businessName,
    businessAddress: businessAddress || '',
    businessDescription: businessDescription || '',
    verificationStatus: 'PENDING',
    businessLogo: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=150&auto=format&fit=crop&q=80',
    createdAt: new Date().toISOString()
  };

  db.data.users.push(newBusiness);
  db.save();

  const token = jwt.sign(
    {
      id: newBusiness.id,
      name: newBusiness.name,
      email: newBusiness.email,
      role: newBusiness.role,
      status: newBusiness.status,
      businessName: newBusiness.businessName,
      verificationStatus: newBusiness.verificationStatus
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.status(201).json({
    message: 'Business account submitted successfully. Status is Pending Verification by Platform Admin.',
    token,
    user: {
      id: newBusiness.id,
      name: newBusiness.name,
      email: newBusiness.email,
      role: newBusiness.role,
      status: newBusiness.status,
      businessName: newBusiness.businessName,
      verificationStatus: newBusiness.verificationStatus
    }
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const user = db.data.users.find(u => u.email.toLowerCase() === email.toLowerCase());
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const valid = bcrypt.compareSync(password, user.password);
  if (!valid) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  if (user.status === 'SUSPENDED') {
    return res.status(403).json({ error: 'Your account has been suspended by the platform administrator.' });
  }

  const token = jwt.sign(
    {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      businessName: user.businessName || null,
      verificationStatus: user.verificationStatus || null
    },
    JWT_SECRET,
    { expiresIn: '7d' }
  );

  return res.json({
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      phone: user.phone,
      businessName: user.businessName,
      businessAddress: user.businessAddress,
      businessLogo: user.businessLogo,
      verificationStatus: user.verificationStatus
    }
  });
});

// Get profile
router.get('/me', authenticateToken, (req, res) => {
  const user = db.data.users.find(u => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ error: 'User not found.' });
  }

  const { password, ...cleanUser } = user;
  return res.json({ user: cleanUser });
});

module.exports = router;
