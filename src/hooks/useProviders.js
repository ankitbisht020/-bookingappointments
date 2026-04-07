/**
 * useProviders Hook
 * Manages provider list with search and category filtering
 */

import { useState, useMemo, useCallback } from 'react';
import { PROVIDERS, CATEGORIES } from '../data/providers';

const useProviders = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');

    const filteredProviders = useMemo(() => {
        let result = PROVIDERS;

        // Filter by category
        if (selectedCategory !== 'All') {
            result = result.filter((p) => p.category === selectedCategory);
        }

        // Filter by search query (name, category, or specialization)
        if (searchQuery.trim()) {
            const q = searchQuery.toLowerCase();
            result = result.filter(
                (p) =>
                    p.name.toLowerCase().includes(q) ||
                    p.category.toLowerCase().includes(q) ||
                    p.specialization.toLowerCase().includes(q)
            );
        }

        return result;
    }, [searchQuery, selectedCategory]);

    const getProviderById = useCallback((id) => {
        return PROVIDERS.find((p) => p.id === id) || null;
    }, []);

    const clearSearch = useCallback(() => {
        setSearchQuery('');
        setSelectedCategory('All');
    }, []);

    return {
        providers: filteredProviders,
        allProviders: PROVIDERS,
        categories: CATEGORIES,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        getProviderById,
        clearSearch,
    };
};

export default useProviders;
