/**
 * Helper/utility functions
 */

/**
 * Generates a unique booking ID
 * @returns {string}
 */
export const generateId = () => {
    return `${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

/**
 * Format a Date object to a readable string like "Mon, 07 Apr 2026"
 * @param {Date} date
 * @returns {string}
 */
export const formatDate = (date) => {
    const d = new Date(date);
    const options = { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' };
    return d.toLocaleDateString('en-IN', options);
};

/**
 * Format a Date object to YYYY-MM-DD string (storage key)
 * @param {Date} date
 * @returns {string}
 */
export const formatDateKey = (date) => {
    const d = new Date(date);
    return d.toISOString().split('T')[0];
};

/**
 * Get next N dates from today (for date selection)
 * @param {number} count
 * @returns {Date[]}
 */
export const getNextDates = (count = 14) => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < count; i++) {
        const d = new Date(today);
        d.setDate(today.getDate() + i);
        dates.push(d);
    }
    return dates;
};

/**
 * Get the short day name from a Date object e.g. "Mon"
 * @param {Date} date
 * @returns {string}
 */
export const getDayName = (date) => {
    return new Date(date).toLocaleDateString('en-US', { weekday: 'short' });
};

/**
 * Validates email format
 * @param {string} email
 * @returns {boolean}
 */
export const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

/**
 * Validates password (min 6 chars)
 * @param {string} password
 * @returns {boolean}
 */
export const isValidPassword = (password) => {
    return password && password.length >= 6;
};

/**
 * Capitalize first letter
 * @param {string} str
 * @returns {string}
 */
export const capitalize = (str) => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
};
