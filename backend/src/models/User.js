const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  // Common fields for all users
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true
  },
  role: {
    type: String,
    enum: ['patient', 'doctor', 'admin'],
    default: 'patient'
  },
  
  // Optional personal fields for all users
  phone: {
    type: String,
    trim: true
  },
  gender: {
    type: String,
    enum: ['male', 'female', 'other'],
    default: null
  },
  dateOfBirth: {
    type: Date,
    default: null
  },

  // Doctor-specific fields
  specialization: {
    type: String,
    trim: true
    // Required when role === 'doctor', but schema doesn't enforce this
  },
  clinicName: {
    type: String,
    trim: true
  },
  clinicAddress: {
    type: String,
    trim: true
  },
  consultationFee: {
    type: Number,
    default: 0
  },
  // Array of day numbers (0 = Sunday, 1 = Monday, ... 6 = Saturday)
  availableDays: {
    type: [Number],
    default: [1, 2, 3, 4, 5] // Monday to Friday by default
  },
  // Array of time slot strings, e.g., ["09:00-12:00", "14:00-17:00"]
  availableTimeSlots: {
    type: [String],
    default: ['09:00-12:00', '14:00-17:00']
  },

  // Professional profile fields (for doctors)
  photoUrl: {
    type: String,
    trim: true
  },
  experienceYears: {
    type: Number,
    default: 0
  },
  rating: {
    type: Number,
    default: 4.5,
    min: 0,
    max: 5
  },
  about: {
    type: String,
    trim: true
  },
  location: {
    type: String,
    trim: true
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);