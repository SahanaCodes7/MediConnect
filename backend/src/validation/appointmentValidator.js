/**
 * Validation helpers for appointment endpoints
 */

/**
 * Validate appointment creation input
 * @param {Object} data - { doctorId, date, slot, reason }
 * @returns {Object} { isValid, errors }
 */
const validateCreateAppointment = (data) => {
  const errors = [];

  if (!data.doctorId || typeof data.doctorId !== 'string') {
    errors.push('Doctor ID is required');
  }

  if (!data.date || typeof data.date !== 'string') {
    errors.push('Appointment date is required');
  } else {
    const date = new Date(data.date);
    if (isNaN(date.getTime())) {
      errors.push('Invalid date format');
    } else if (date < new Date()) {
      errors.push('Appointment date cannot be in the past');
    }
  }

  if (data.slot && typeof data.slot !== 'string') {
    errors.push('Slot must be a string');
  }

  if (data.reason && typeof data.reason === 'string' && data.reason.trim().length > 1000) {
    errors.push('Reason must not exceed 1000 characters');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate appointment status update
 * @param {Object} data - { status, cancelReason }
 * @returns {Object} { isValid, errors }
 */
const validateStatusUpdate = (data) => {
  const errors = [];

  if (!data.status || !['pending', 'confirmed', 'cancelled'].includes(data.status)) {
    errors.push('Status must be pending, confirmed, or cancelled');
  }

  if (data.status === 'cancelled') {
    if (!data.cancelReason || typeof data.cancelReason !== 'string') {
      errors.push('Cancel reason is required when cancelling an appointment');
    } else if (data.cancelReason.trim().length < 3) {
      errors.push('Cancel reason must be at least 3 characters');
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

module.exports = {
  validateCreateAppointment,
  validateStatusUpdate
};
