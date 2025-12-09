const express = require('express');
const Appointment = require('../models/Appointment');
const User = require('../models/User');
const auth = require('../middleware/authMiddleware');
const { validateCreateAppointment, validateStatusUpdate } = require('../validation/appointmentValidator');
const { isDateWithinAvailableDays, isTimeSlotWithinAvailable, getAvailableSlotsForDoctor } = require('../helpers/appointmentHelper');

const router = express.Router();

/**
 * POST /api/appointments
 * Create a new appointment (patient only)
 */
router.post('/', auth('patient'), async (req, res, next) => {
  try {
    const { doctorId, date, slot, reason } = req.body;

    // Validate input
    const validation = validateCreateAppointment(req.body);
    if (!validation.isValid) {
      return res.status(400).json({ message: 'Validation error', details: validation.errors });
    }

    // Verify doctor exists
    const doctor = await User.findById(doctorId);
    if (!doctor || doctor.role !== 'doctor') {
      return res.status(400).json({ message: 'Invalid doctor selected' });
    }

    const appointmentDate = new Date(date);

    // Check doctor availability - date must be within available days
    const isDateAvailable = isDateWithinAvailableDays(appointmentDate, doctor.availableDays);
    if (!isDateAvailable) {
      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const availableDayNames = doctor.availableDays.map(d => dayNames[d]).join(', ');
      return res.status(400).json({ 
        message: `Doctor is not available on ${dayNames[appointmentDate.getDay()]}. Available days: ${availableDayNames}` 
      });
    }

    // Check if time slot is within available time slots
    if (slot) {
      const isSlotValid = isTimeSlotWithinAvailable(slot, doctor.availableTimeSlots);
      if (!isSlotValid) {
        return res.status(400).json({ 
          message: `Time slot ${slot} is outside doctor's available hours: ${doctor.availableTimeSlots.join(', ')}` 
        });
      }
    }

    // Check for double-booking
    const dayStart = new Date(appointmentDate);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(appointmentDate);
    dayEnd.setHours(23, 59, 59, 999);

    const existingAppointment = await Appointment.findOne({
      doctor: doctorId,
      date: { $gte: dayStart, $lte: dayEnd },
      ...(slot && { slot: slot }),
      status: { $ne: 'cancelled' }
    });

    if (existingAppointment) {
      return res.status(400).json({ message: 'This time slot is not available. Please choose another slot.' });
    }

    // Create appointment
    const appointment = await Appointment.create({
      patient: req.user.id,
      doctor: doctorId,
      date: appointmentDate,
      slot: slot || null,
      reason: reason || '',
      status: 'pending'
    });

    // Populate references
    await appointment.populate('patient', 'name email phone');
    await appointment.populate('doctor', 'name email specialization consultationFee');

    res.status(201).json({
      message: 'Appointment created successfully',
      appointment
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/appointments/available-slots/:doctorId
 * Get available time slots for a doctor on a specific date
 * Query params: date (YYYY-MM-DD format)
 */
router.get('/available-slots/:doctorId', async (req, res, next) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).json({ message: 'Date query parameter is required' });
    }

    // Find doctor
    const doctor = await User.findById(req.params.doctorId);
    if (!doctor || doctor.role !== 'doctor') {
      return res.status(400).json({ message: 'Doctor not found' });
    }

    const appointmentDate = new Date(date);
    if (isNaN(appointmentDate.getTime())) {
      return res.status(400).json({ message: 'Invalid date format' });
    }

    // Check if date is within available days
    const isDateAvailable = isDateWithinAvailableDays(appointmentDate, doctor.availableDays);
    if (!isDateAvailable) {
      return res.status(400).json({ message: 'Doctor is not available on this day' });
    }

    // Get all possible slots from doctor's available time slots
    const allSlots = getAvailableSlotsForDoctor(doctor.availableTimeSlots);

    // Find booked slots for this date
    const dayStart = new Date(appointmentDate);
    dayStart.setHours(0, 0, 0, 0);
    const dayEnd = new Date(appointmentDate);
    dayEnd.setHours(23, 59, 59, 999);

    const bookedAppointments = await Appointment.find({
      doctor: req.params.doctorId,
      date: { $gte: dayStart, $lte: dayEnd },
      status: { $ne: 'cancelled' }
    }).select('slot');

    const bookedSlots = bookedAppointments.map(appt => appt.slot).filter(Boolean);

    // Return available slots (those not booked)
    const availableSlots = allSlots.filter(slot => !bookedSlots.includes(slot));

    res.json({
      date: date,
      availableSlots,
      doctorName: doctor.name,
      specialization: doctor.specialization
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/appointments
 * Get appointments (filtered by user role)
 * Query params: status, fromDate, toDate, page, limit
 */
router.get('/', auth(), async (req, res, next) => {
  try {
    const { status, fromDate, toDate, page = 1, limit = 10 } = req.query;
    
    // Build query based on user role
    const query = {};

    if (req.user.role === 'patient') {
      query.patient = req.user.id;
    } else if (req.user.role === 'doctor') {
      query.doctor = req.user.id;
    }
    // admin can see all appointments

    // Filter by status
    if (status && ['pending', 'confirmed', 'cancelled'].includes(status)) {
      query.status = status;
    }

    // Filter by date range
    if (fromDate || toDate) {
      query.date = {};
      if (fromDate) {
        query.date.$gte = new Date(fromDate);
      }
      if (toDate) {
        const toDateObj = new Date(toDate);
        toDateObj.setHours(23, 59, 59, 999);
        query.date.$lte = toDateObj;
      }
    }

    // Pagination
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(50, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    // Fetch appointments
    const appointments = await Appointment.find(query)
      .populate('patient', 'name email phone gender')
      .populate('doctor', 'name email specialization consultationFee clinicName')
      .sort({ date: 1 })
      .skip(skip)
      .limit(limitNum);

    // Get total count for pagination
    const totalCount = await Appointment.countDocuments(query);
    const totalPages = Math.ceil(totalCount / limitNum);

    res.json({
      data: appointments,
      page: pageNum,
      limit: limitNum,
      totalCount,
      totalPages
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/appointments/:id
 * Get single appointment details
 */
router.get('/:id', auth(), async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('patient', 'name email phone gender')
      .populate('doctor', 'name email specialization consultationFee clinicName clinicAddress');

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check authorization
    if (
      req.user.role === 'patient' && String(appointment.patient._id) !== req.user.id &&
      req.user.role === 'doctor' && String(appointment.doctor._id) !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Not authorized to view this appointment' });
    }

    res.json(appointment);
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /api/appointments/:id/status
 * Update appointment status (doctor/admin only)
 */
router.put('/:id/status', auth(['doctor', 'admin']), async (req, res, next) => {
  try {
    const { status, cancelReason } = req.body;

    // Validate input
    const validation = validateStatusUpdate(req.body);
    if (!validation.isValid) {
      return res.status(400).json({ message: 'Validation error', details: validation.errors });
    }

    // Find appointment
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check authorization (doctor can only update their own appointments)
    if (req.user.role === 'doctor' && String(appointment.doctor) !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this appointment' });
    }

    // Update status and cancel reason
    appointment.status = status;
    if (status === 'cancelled') {
      appointment.cancelReason = cancelReason;
    }

    await appointment.save();
    await appointment.populate('patient', 'name email');
    await appointment.populate('doctor', 'name email specialization');

    res.json({
      message: 'Appointment updated successfully',
      appointment
    });
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /api/appointments/:id
 * Cancel appointment (patient or doctor)
 */
router.delete('/:id', auth(), async (req, res, next) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    // Check authorization
    if (
      req.user.role === 'patient' && String(appointment.patient) !== req.user.id &&
      req.user.role === 'doctor' && String(appointment.doctor) !== req.user.id &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({ message: 'Not authorized to cancel this appointment' });
    }

    // Soft delete by marking as cancelled
    appointment.status = 'cancelled';
    appointment.cancelReason = 'User cancelled';
    await appointment.save();

    res.json({ message: 'Appointment cancelled successfully' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;