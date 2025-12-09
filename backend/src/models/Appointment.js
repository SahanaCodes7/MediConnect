const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  doctor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: true
  },
  // Time slot in format "HH:MM-HH:MM" (e.g., "10:30-11:00")
  slot: {
    type: String,
    default: null
  },
  reason: {
    type: String,
    trim: true,
    maxlength: 1000
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending'
  },
  // Reason for cancellation (if status === 'cancelled')
  cancelReason: {
    type: String,
    trim: true
  },
  durationMinutes: {
    type: Number,
    default: 30
  },
  notes: {
    type: String,
    trim: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Appointment', appointmentSchema);