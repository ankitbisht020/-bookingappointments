/**
 * Storage Service
 * Wraps AsyncStorage with clean async/await API
 */

import AsyncStorage from '@react-native-async-storage/async-storage';

/**
 * Save data to AsyncStorage
 * @param {string} key
 * @param {any} value - will be JSON stringified
 */
export const saveData = async (key, value) => {
    try {
        const json = JSON.stringify(value);
        await AsyncStorage.setItem(key, json);
    } catch (error) {
        console.error(`[StorageService] Error saving ${key}:`, error);
        throw error;
    }
};

/**
 * Load data from AsyncStorage
 * @param {string} key
 * @returns {any} - parsed JSON or null
 */
export const loadData = async (key) => {
    try {
        const json = await AsyncStorage.getItem(key);
        return json != null ? JSON.parse(json) : null;
    } catch (error) {
        console.error(`[StorageService] Error loading ${key}:`, error);
        return null;
    }
};

/**
 * Remove a key from AsyncStorage
 * @param {string} key
 */
export const removeData = async (key) => {
    try {
        await AsyncStorage.removeItem(key);
    } catch (error) {
        console.error(`[StorageService] Error removing ${key}:`, error);
        throw error;
    }
};

/**
 * Merge value into existing object at key
 * @param {string} key
 * @param {object} value
 */
export const mergeData = async (key, value) => {
    try {
        const json = JSON.stringify(value);
        await AsyncStorage.mergeItem(key, json);
    } catch (error) {
        console.error(`[StorageService] Error merging ${key}:`, error);
        throw error;
    }
};
