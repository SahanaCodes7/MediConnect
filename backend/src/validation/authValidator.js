/**
 * Validation helpers for authentication endpoints
 */

// Regex patterns
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_MIN_LENGTH = 6;

/**
 * Validate registration input
 * @param {Object} data - { name, email, password, role, specialization }
 * @returns {Object} { isValid, errors }
 */
const validateRegister = (data) => {
  const errors = [];

  // Name validation
  if (!data.name || typeof data.name !== 'string') {
    errors.push('Name is required');
  } else if (data.name.trim().length < 2) {
    errors.push('Name must be at least 2 characters');
  } else if (data.name.trim().length > 100) {
    errors.push('Name must not exceed 100 characters');
  }

  // Email validation
  if (!data.email || typeof data.email !== 'string') {
    errors.push('Email is required');
  } else if (!EMAIL_REGEX.test(data.email.toLowerCase())) {
    errors.push('Email format is invalid');
  }

  // Password validation
  if (!data.password || typeof data.password !== 'string') {
    errors.push('Password is required');
  } else if (data.password.length < PASSWORD_MIN_LENGTH) {
    errors.push(`Password must be at least ${PASSWORD_MIN_LENGTH} characters`);
  }

  // Role validation
  if (data.role && !['patient', 'doctor', 'admin'].includes(data.role)) {
    errors.push('Role must be patient, doctor, or admin');
  }

  // Specialization validation (required for doctors)
  if (data.role === 'doctor') {
    if (!data.specialization || typeof data.specialization !== 'string') {
      errors.push('Specialization is required for doctors');
    } else if (data.specialization.trim().length < 2) {
      errors.push('Specialization must be at least 2 characters');
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate login input
 * @param {Object} data - { email, password }
 * @returns {Object} { isValid, errors }
 */
const validateLogin = (data) => {
  const errors = [];

  if (!data.email || typeof data.email !== 'string') {
    errors.push('Email is required');
  } else if (!EMAIL_REGEX.test(data.email.toLowerCase())) {
    errors.push('Email format is invalid');
  }

  if (!data.password || typeof data.password !== 'string') {
    errors.push('Password is required');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

/**
 * Validate profile update input
 * @param {Object} data - { phone, gender, dateOfBirth, ... }
 * @returns {Object} { isValid, errors }
 */
const validateProfileUpdate = (data) => {
  const errors = [];

  if (data.phone) {
    const phoneRegex = /^[0-9\-\+\(\)\s]{10,}$/;
    if (!phoneRegex.test(data.phone)) {
      errors.push('Invalid phone number format');
    }
  }

  if (data.gender && !['male', 'female', 'other'].includes(data.gender)) {
    errors.push('Gender must be male, female, or other');
  }

  if (data.dateOfBirth) {
    const date = new Date(data.dateOfBirth);
    if (isNaN(date.getTime())) {
      errors.push('Invalid date of birth');
    } else if (date > new Date()) {
      errors.push('Date of birth cannot be in the future');
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

module.exports = {
  validateRegister,
  validateLogin,
  validateProfileUpdate
};
