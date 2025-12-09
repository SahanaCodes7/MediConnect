const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { validateRegister, validateLogin } = require('../validation/authValidator');
const auth = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * POST /api/auth/register
 * Register a new user (patient, doctor, or admin)
 */
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, role, specialization } = req.body;

    // Validate input
    const validation = validateRegister(req.body);
    if (!validation.isValid) {
      return res.status(400).json({ message: 'Validation error', details: validation.errors });
    }

    // Check if user already exists
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);

    // Create user
    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase(),
      password: hashed,
      role: role || 'patient',
      specialization: role === 'doctor' ? specialization.trim() : undefined
    });

    // Return success response
    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/auth/login
 * Login user and return JWT token
 */
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate input
    const validation = validateLogin(req.body);
    if (!validation.isValid) {
      return res.status(400).json({ message: 'Validation error', details: validation.errors });
    }

    // Find user by email (case-insensitive)
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      console.log(`[LOGIN] User not found: ${email.toLowerCase()}`);
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      console.log(`[LOGIN] Password mismatch for user: ${email.toLowerCase()}`);
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    // Create JWT payload
    const payload = {
      id: user._id,
      role: user.role,
      name: user.name,
      email: user.email
    };

    // Sign token
    const token = jwt.sign(payload, process.env.JWT_SECRET || 'devsecret', { expiresIn: '7d' });

    console.log(`[LOGIN] Successful login for: ${email.toLowerCase()}`);
    res.json({
      message: 'Login successful',
      token,
      user: payload
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/auth/doctors
 * Get all doctors with filtering and search
 * Public endpoint
 * Query params:
 *   - specialization: filter by specialty (case-insensitive)
 *   - minRating: filter by minimum rating (e.g., 4.0, 4.5)
 *   - search: search by name or specialization (case-insensitive)
 */
router.get('/doctors', async (req, res, next) => {
  try {
    const { specialization, minRating, search } = req.query;
    
    // Build filter object
    const filter = { role: 'doctor' };
    
    // Filter by specialization
    if (specialization) {
      filter.specialization = new RegExp(specialization, 'i');
    }
    
    // Filter by minimum rating
    if (minRating) {
      filter.rating = { $gte: parseFloat(minRating) };
    }
    
    // Search by name or specialization
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      filter.$or = [
        { name: searchRegex },
        { specialization: searchRegex }
      ];
    }
    
    const doctors = await User.find(filter)
      .select('_id name email specialization photoUrl experienceYears rating about clinicName location');

    res.json(doctors);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/auth/me
 * Get current logged-in user profile
 */
router.get('/me', auth(), async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/auth/me
 * Update current user profile (non-sensitive fields)
 */
router.put('/me', auth(), async (req, res, next) => {
  try {
    const { phone, gender, dateOfBirth, clinicName, clinicAddress, consultationFee, availableDays, availableTimeSlots } = req.body;

    // Find user
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update allowed fields
    if (phone !== undefined) user.phone = phone;
    if (gender !== undefined) user.gender = gender;
    if (dateOfBirth !== undefined) user.dateOfBirth = dateOfBirth;

    // Doctor-specific fields
    if (user.role === 'doctor') {
      if (clinicName !== undefined) user.clinicName = clinicName;
      if (clinicAddress !== undefined) user.clinicAddress = clinicAddress;
      if (consultationFee !== undefined) user.consultationFee = consultationFee;
      if (availableDays !== undefined) user.availableDays = availableDays;
      if (availableTimeSlots !== undefined) user.availableTimeSlots = availableTimeSlots;
    }

    await user.save();

    res.json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        phone: user.phone,
        gender: user.gender,
        dateOfBirth: user.dateOfBirth,
        clinicName: user.clinicName,
        clinicAddress: user.clinicAddress,
        consultationFee: user.consultationFee,
        availableDays: user.availableDays,
        availableTimeSlots: user.availableTimeSlots
      }
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;