const express = require('express');
const auth = require('../middleware/authMiddleware');
const User = require('../models/User');
const Appointment = require('../models/Appointment');

const router = express.Router();

/**
 * GET /api/admin/users
 * List all users with optional filters
 * Query params: role, search, page, limit
 * Admin only
 */
router.get('/users', auth('admin'), async (req, res, next) => {
  try {
    const { role, search, page = 1, limit = 20 } = req.query;

    // Build query
    const query = {};

    if (role && ['patient', 'doctor', 'admin'].includes(role)) {
      query.role = role;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    // Pagination
    const pageNum = Math.max(1, parseInt(page));
    const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
    const skip = (pageNum - 1) * limitNum;

    // Fetch users
    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limitNum);

    // Get total count
    const totalCount = await User.countDocuments(query);
    const totalPages = Math.ceil(totalCount / limitNum);

    res.json({
      data: users,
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
 * GET /api/admin/appointments/summary
 * Get appointment statistics and summary
 * Admin only
 */
router.get('/appointments/summary', auth('admin'), async (req, res, next) => {
  try {
    // Total appointments
    const totalAppointments = await Appointment.countDocuments();

    // Count by status
    const byStatus = await Appointment.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const statusSummary = {
      pending: 0,
      confirmed: 0,
      cancelled: 0
    };

    byStatus.forEach(item => {
      statusSummary[item._id] = item.count;
    });

    // Count by doctor
    const appointmentsByDoctor = await Appointment.aggregate([
      {
        $group: {
          _id: '$doctor',
          count: { $sum: 1 }
        }
      },
      {
        $lookup: {
          from: 'users',
          localField: '_id',
          foreignField: '_id',
          as: 'doctorInfo'
        }
      },
      {
        $unwind: '$doctorInfo'
      },
      {
        $project: {
          doctorId: '$_id',
          doctorName: '$doctorInfo.name',
          specialization: '$doctorInfo.specialization',
          appointmentCount: '$count'
        }
      },
      {
        $sort: { appointmentCount: -1 }
      }
    ]);

    // Upcoming appointments
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const upcomingCount = await Appointment.countDocuments({
      date: { $gte: today },
      status: { $ne: 'cancelled' }
    });

    res.json({
      totalAppointments,
      byStatus: statusSummary,
      appointmentsByDoctor,
      upcomingAppointments: upcomingCount
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/admin/stats
 * Get overall system statistics
 * Admin only
 */
router.get('/stats', auth('admin'), async (req, res, next) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalPatients = await User.countDocuments({ role: 'patient' });
    const totalDoctors = await User.countDocuments({ role: 'doctor' });
    const totalAppointments = await Appointment.countDocuments();

    res.json({
      totalUsers,
      totalPatients,
      totalDoctors,
      totalAppointments,
      averageAppointmentsPerDoctor: totalDoctors > 0 ? (totalAppointments / totalDoctors).toFixed(2) : 0
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
