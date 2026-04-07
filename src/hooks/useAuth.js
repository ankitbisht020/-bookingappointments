/**
 * useAuth Hook
 * Manages authentication state across the app
 */

import { useState, useEffect, useCallback } from 'react';
import {
    loginUser,
    registerUser,
    logoutUser,
    getCurrentUser,
} from '../services/authService';

const useAuth = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Load session on mount
    useEffect(() => {
        const loadSession = async () => {
            try {
                const sessionUser = await getCurrentUser();
                setUser(sessionUser);
            } catch (e) {
                console.error('[useAuth] Failed to load session:', e);
            } finally {
                setLoading(false);
            }
        };
        loadSession();
    }, []);

    const login = useCallback(async (email, password) => {
        setLoading(true);
        setError(null);
        const result = await loginUser(email, password);
        if (result.success) {
            setUser(result.user);
        } else {
            setError(result.error);
        }
        setLoading(false);
        return result;
    }, []);

    const register = useCallback(async (name, email, password) => {
        setLoading(true);
        setError(null);
        const result = await registerUser(name, email, password);
        if (result.success) {
            setUser(result.user);
        } else {
            setError(result.error);
        }
        setLoading(false);
        return result;
    }, []);

    const logout = useCallback(async () => {
        setLoading(true);
        await logoutUser();
        setUser(null);
        setLoading(false);
    }, []);

    const clearError = useCallback(() => setError(null), []);

    return { user, loading, error, login, register, logout, clearError };
};

export default useAuth;
