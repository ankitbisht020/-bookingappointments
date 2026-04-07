/**
 * useAppointments Hook
 * Manages appointment state for the current user
 */

import { useState, useCallback } from 'react';
import {
    getUserAppointments,
    bookAppointment,
    cancelAppointment,
    getBookedSlotsForProvider,
} from '../services/appointmentService';

const useAppointments = (userId) => {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    /** Load all appointments for the user */
    const fetchAppointments = useCallback(async () => {
        if (!userId) return;
        setLoading(true);
        setError(null);
        try {
            const data = await getUserAppointments(userId);
            // Show most recent first
            const sorted = data
                .filter((a) => a.status !== 'cancelled')
                .sort((a, b) => new Date(b.bookedAt) - new Date(a.bookedAt));
            setAppointments(sorted);
        } catch (e) {
            setError('Failed to load appointments.');
        } finally {
            setLoading(false);
        }
    }, [userId]);

    /** Book a new appointment */
    const book = useCallback(async (params) => {
        setLoading(true);
        setError(null);
        const result = await bookAppointment(params);
        if (!result.success) {
            setError(result.error);
        }
        setLoading(false);
        return result;
    }, []);

    /** Cancel an appointment */
    const cancel = useCallback(
        async (appointmentId) => {
            setLoading(true);
            setError(null);
            const result = await cancelAppointment(appointmentId);
            if (result.success) {
                // Optimistically remove from local state
                setAppointments((prev) => prev.filter((a) => a.id !== appointmentId));
            } else {
                setError(result.error);
            }
            setLoading(false);
            return result;
        },
        []
    );

    /** Get booked slots for a specific provider+date */
    const getBookedSlots = useCallback(async (providerId, dateKey) => {
        return await getBookedSlotsForProvider(providerId, dateKey);
    }, []);

    const clearError = useCallback(() => setError(null), []);

    return {
        appointments,
        loading,
        error,
        fetchAppointments,
        book,
        cancel,
        getBookedSlots,
        clearError,
    };
};

export default useAppointments;
