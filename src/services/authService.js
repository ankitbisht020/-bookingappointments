/**
 * Auth Service
 * Handles register, login, logout using AsyncStorage (mock auth)
 */

import { saveData, loadData, removeData } from './storageService';
import { STORAGE_KEYS } from '../utils/constants';
import { generateId, isValidEmail, isValidPassword } from '../utils/helpers';

/**
 * Register a new user
 * @param {string} name
 * @param {string} email
 * @param {string} password
 * @returns {{ success: boolean, user?: object, error?: string }}
 */
export const registerUser = async (name, email, password) => {
    try {
        // Validate inputs
        if (!name || name.trim().length < 2) {
            return { success: false, error: 'Name must be at least 2 characters.' };
        }
        if (!isValidEmail(email)) {
            return { success: false, error: 'Please enter a valid email address.' };
        }
        if (!isValidPassword(password)) {
            return { success: false, error: 'Password must be at least 6 characters.' };
        }

        // Load existing users
        const users = (await loadData(STORAGE_KEYS.USERS)) || [];

        // Check if email already exists
        const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
        if (exists) {
            return { success: false, error: 'An account with this email already exists.' };
        }

        // Create new user object
        const newUser = {
            id: generateId(),
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password, // In a real app, hash this!
            createdAt: new Date().toISOString(),
        };

        // Save user to list and set session
        await saveData(STORAGE_KEYS.USERS, [...users, newUser]);

        const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email };
        await saveData(STORAGE_KEYS.USER_SESSION, sessionUser);

        return { success: true, user: sessionUser };
    } catch (error) {
        console.error('[AuthService] Register error:', error);
        return { success: false, error: 'Something went wrong. Please try again.' };
    }
};

/**
 * Login an existing user
 * @param {string} email
 * @param {string} password
 * @returns {{ success: boolean, user?: object, error?: string }}
 */
export const loginUser = async (email, password) => {
    try {
        if (!isValidEmail(email)) {
            return { success: false, error: 'Please enter a valid email address.' };
        }
        if (!password) {
            return { success: false, error: 'Please enter your password.' };
        }

        const users = (await loadData(STORAGE_KEYS.USERS)) || [];
        const user = users.find(
            (u) =>
                u.email.toLowerCase() === email.toLowerCase().trim() && u.password === password
        );

        if (!user) {
            return { success: false, error: 'Invalid email or password.' };
        }

        const sessionUser = { id: user.id, name: user.name, email: user.email };
        await saveData(STORAGE_KEYS.USER_SESSION, sessionUser);

        return { success: true, user: sessionUser };
    } catch (error) {
        console.error('[AuthService] Login error:', error);
        return { success: false, error: 'Something went wrong. Please try again.' };
    }
};

/**
 * Logout the current user
 */
export const logoutUser = async () => {
    try {
        await removeData(STORAGE_KEYS.USER_SESSION);
    } catch (error) {
        console.error('[AuthService] Logout error:', error);
        throw error;
    }
};

/**
 * Get the current user session
 * @returns {object|null}
 */
export const getCurrentUser = async () => {
    return await loadData(STORAGE_KEYS.USER_SESSION);
};
