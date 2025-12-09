/**
 * Helper functions for appointment scheduling and availability
 */

/**
 * Check if a date falls within doctor's available days
 * @param {Date} date - The appointment date
 * @param {number[]} availableDays - Array of available weekday numbers (0-6)
 * @returns {boolean}
 */
const isDateWithinAvailableDays = (date, availableDays) => {
  const dayOfWeek = date.getDay();
  return availableDays.includes(dayOfWeek);
};

/**
 * Check if a time slot falls within any of the doctor's available time slots
 * @param {string} slot - Time slot in format "HH:MM-HH:MM"
 * @param {string[]} availableTimeSlots - Array of available slots
 * @returns {boolean}
 */
const isTimeSlotWithinAvailable = (slot, availableTimeSlots) => {
  if (!slot) return true; // If no slot specified, consider it valid
  
  const [slotStart, slotEnd] = slot.split('-').map(t => t.trim());
  
  return availableTimeSlots.some(available => {
    const [availStart, availEnd] = available.split('-').map(t => t.trim());
    
    // Check if slot falls within the available time range
    return slotStart >= availStart && slotEnd <= availEnd;
  });
};

/**
 * Generate available 30-minute slots within a time window
 * @param {string} timeWindow - Time window in format "HH:MM-HH:MM"
 * @returns {string[]} Array of 30-minute slots
 */
const generateSlotsFromTimeWindow = (timeWindow) => {
  const [start, end] = timeWindow.split('-').map(t => t.trim());
  const [startHour, startMin] = start.split(':').map(Number);
  const [endHour, endMin] = end.split(':').map(Number);
  
  const slots = [];
  let currentHour = startHour;
  let currentMin = startMin;
  
  const endTotalMin = endHour * 60 + endMin;
  
  while (currentHour * 60 + currentMin < endTotalMin) {
    const nextMin = currentMin + 30;
    const nextHour = currentHour + Math.floor(nextMin / 60);
    const finalMin = nextMin % 60;
    
    if (nextHour * 60 + finalMin <= endTotalMin) {
      const slotStart = `${String(currentHour).padStart(2, '0')}:${String(currentMin).padStart(2, '0')}`;
      const slotEnd = `${String(nextHour).padStart(2, '0')}:${String(finalMin).padStart(2, '0')}`;
      slots.push(`${slotStart}-${slotEnd}`);
    }
    
    currentHour = nextHour;
    currentMin = finalMin;
  }
  
  return slots;
};

/**
 * Generate all available slots for a doctor on a specific date
 * @param {string[]} availableTimeSlots - Doctor's available time slots
 * @returns {string[]} Array of all generated 30-minute slots
 */
const getAvailableSlotsForDoctor = (availableTimeSlots) => {
  const allSlots = [];
  
  availableTimeSlots.forEach(timeWindow => {
    const slots = generateSlotsFromTimeWindow(timeWindow);
    allSlots.push(...slots);
  });
  
  return allSlots;
};

module.exports = {
  isDateWithinAvailableDays,
  isTimeSlotWithinAvailable,
  generateSlotsFromTimeWindow,
  getAvailableSlotsForDoctor
};
