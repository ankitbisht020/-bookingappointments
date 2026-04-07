/**
 * Appointment Service
 * Handles booking, cancellation, and retrieval of appointments
 */

import { saveData, loadData } from './storageService';
import { STORAGE_KEYS } from '../utils/constants';
import { generateId } from '../utils/helpers';

/**
 * Get all appointments for the current user
 * @param {string} userId
 * @returns {object[]}
 */
export const getUserAppointments = async (userId) => {
    try {
        const all = (await loadData(STORAGE_KEYS.APPOINTMENTS)) || [];
        return all.filter((a) => a.userId === userId);
    } catch (error) {
        console.error('[AppointmentService] Get appointments error:', error);
        return [];
    }
};

/**
 * Get all appointments (all users) - used for slot blocking logic
 * @returns {object[]}
 */
export const getAllAppointments = async () => {
    try {
        return (await loadData(STORAGE_KEYS.APPOINTMENTS)) || [];
    } catch (error) {
        console.error('[AppointmentService] Get all appointments error:', error);
        return [];
    }
};

/**
 * Check if a specific slot is already booked for a provider on a date
 * @param {string} providerId
 * @param {string} dateKey - YYYY-MM-DD
 * @param {string} timeSlot
 * @returns {boolean}
 */
export const isSlotBooked = async (providerId, dateKey, timeSlot) => {
    try {
        const all = await getAllAppointments();
        return all.some(
            (a) =>
                a.providerId === providerId &&
                a.dateKey === dateKey &&
                a.timeSlot === timeSlot &&
                a.status !== 'cancelled'
        );
    } catch (error) {
        console.error('[AppointmentService] isSlotBooked error:', error);
        return false;
    }
};

/**
 * Get all booked (non-cancelled) slots for a provider on a specific date
 * @param {string} providerId
 * @param {string} dateKey
 * @returns {string[]} - array of booked time strings
 */
export const getBookedSlotsForProvider = async (providerId, dateKey) => {
    try {
        const all = await getAllAppointments();
        return all
            .filter(
                (a) =>
                    a.providerId === providerId &&
                    a.dateKey === dateKey &&
                    a.status !== 'cancelled'
            )
            .map((a) => a.timeSlot);
    } catch (error) {
        console.error('[AppointmentService] getBookedSlots error:', error);
        return [];
    }
};

/**
 * Book a new appointment
 * @param {object} params
 * @returns {{ success: boolean, appointment?: object, error?: string }}
 */
export const bookAppointment = async ({
    userId,
    userName,
    providerId,
    providerName,
    providerCategory,
    dateKey,
    dateLabel,
    timeSlot,
}) => {
    try {
        // Double-check slot availability (prevent race condition)
        const alreadyBooked = await isSlotBooked(providerId, dateKey, timeSlot);
        if (alreadyBooked) {
            return { success: false, error: 'This slot was just booked. Please choose another.' };
        }

        const newAppointment = {
            id: generateId(),
            userId,
            userName,
            providerId,
            providerName,
            providerCategory,
            dateKey,
            dateLabel,
            timeSlot,
            status: 'confirmed',
            bookedAt: new Date().toISOString(),
        };

        const all = (await loadData(STORAGE_KEYS.APPOINTMENTS)) || [];
        await saveData(STORAGE_KEYS.APPOINTMENTS, [...all, newAppointment]);

        return { success: true, appointment: newAppointment };
    } catch (error) {
        console.error('[AppointmentService] bookAppointment error:', error);
        return { success: false, error: 'Booking failed. Please try again.' };
    }
};

/**
 * Cancel an appointment by ID
 * @param {string} appointmentId
 * @returns {{ success: boolean, error?: string }}
 */
export const cancelAppointment = async (appointmentId) => {
    try {
        const all = (await loadData(STORAGE_KEYS.APPOINTMENTS)) || [];
        const updated = all.map((a) =>
            a.id === appointmentId ? { ...a, status: 'cancelled', cancelledAt: new Date().toISOString() } : a
        );
        await saveData(STORAGE_KEYS.APPOINTMENTS, updated);
        return { success: true };
    } catch (error) {
        console.error('[AppointmentService] cancelAppointment error:', error);
        return { success: false, error: 'Cancellation failed. Please try again.' };
    }
};
