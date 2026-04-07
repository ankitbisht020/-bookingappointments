/**
 * HomeScreen
 * Displays provider list with search and category filter
 */

import React from 'react';
import {
    View,
    Text,
    FlatList,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import useProviders from '../../hooks/useProviders';
import ProviderCard from '../../components/ProviderCard';
import SearchBar from '../../components/SearchBar';
import EmptyState from '../../components/EmptyState';
import { COLORS, FONT_SIZES, SPACING, CATEGORY_COLORS } from '../../utils/constants';

const HomeScreen = ({ navigation, user }) => {
    const {
        providers,
        categories,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        clearSearch,
    } = useProviders();

    const handleProviderPress = (provider) => {
        navigation.navigate('ProviderDetail', { provider });
    };

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Hello, {user?.name?.split(' ')[0]} 👋</Text>
                    <Text style={styles.subGreeting}>Book your next appointment</Text>
                </View>
                <View style={styles.avatarCircle}>
                    <Text style={styles.avatarText}>
                        {user?.name?.charAt(0).toUpperCase()}
                    </Text>
                </View>
            </View>

            {/* Search Bar */}
            <View style={styles.searchWrapper}>
                <SearchBar
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                    onClear={clearSearch}
                    placeholder="Search providers, specializations..."
                />
            </View>

            {/* Category Filter */}
            {/* <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.categoriesContainer}
            >
                {categories.map((cat) => {
                    const isActive = selectedCategory === cat;
                    const color = COLORS.primary;
                    return (
                        <TouchableOpacity
                            key={cat}
                            style={[
                                styles.categoryChip,
                                isActive && { backgroundColor: color, borderColor: color },
                            ]}
                            onPress={() => setSelectedCategory(cat)}
                        >
                            <Text style={[styles.categoryChipText, isActive && styles.activeCategoryText]}>
                                {cat}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView> */}

            {/* Results Count */}
            <Text style={styles.resultsCount}>
                {providers.length} Provider{providers.length !== 1 ? 's' : ''} found
            </Text>

            {/* Provider List */}
            <FlatList
                data={providers}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <ProviderCard provider={item} onPress={handleProviderPress} />
                )}
                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                ListEmptyComponent={
                    <EmptyState
                        emoji="🔍"
                        title="No providers found"
                        subtitle="Try adjusting your search or changing the category filter."
                    />
                }
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.lg,
        paddingTop: SPACING.xxl,
        paddingBottom: SPACING.xl,
    },
    greeting: {
        fontSize: FONT_SIZES.xl,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    subGreeting: {
        fontSize: FONT_SIZES.sm,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 2,
    },
    avatarCircle: {
        width: 44,
        height: 44,
        borderRadius: 22,
        backgroundColor: 'rgba(255,255,255,0.25)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    avatarText: {
        fontSize: FONT_SIZES.xl,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    searchWrapper: {
        marginHorizontal: SPACING.lg,
        marginTop: -SPACING.lg,
        marginBottom: SPACING.sm,
    },
    categoriesContainer: {
        paddingHorizontal: SPACING.xl,
        paddingVertical: SPACING.sm,
        gap: SPACING.sm,
    },
    categoryChip: {
        paddingHorizontal: SPACING.md,
        paddingVertical: 7,
        borderRadius: 20,
        borderWidth: 1.5,
        borderColor: COLORS.border,
        backgroundColor: COLORS.surface,
        marginRight: SPACING.sm,
    },
    categoryChipText: {
        fontSize: FONT_SIZES.sm,
        fontWeight: '600',
        color: COLORS.textPrimary,
    },
    activeCategoryText: {
        color: '#000000',
    },
    resultsCount: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textMuted,
        marginHorizontal: SPACING.lg,
        marginBottom: SPACING.sm,
    },
    listContent: {
        paddingHorizontal: SPACING.lg,
        paddingBottom: SPACING.xl,
    },
});

export default HomeScreen;
