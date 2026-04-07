/**
 * ProviderCard Component
 * Displays a service provider in a card format on the Home screen
 */

import React from 'react';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING, CATEGORY_COLORS, CATEGORY_ICONS } from '../utils/constants';

const ProviderCard = ({ provider, onPress }) => {
    const categoryColor = CATEGORY_COLORS[provider.category] || CATEGORY_COLORS.Default;
    const categoryIcon = CATEGORY_ICONS[provider.category] || CATEGORY_ICONS.Default;

    return (
        <TouchableOpacity
            style={styles.card}
            onPress={() => onPress(provider)}
            activeOpacity={0.88}
        >
            {/* Left: Avatar */}
            <Image source={{ uri: provider.image }} style={styles.avatar} />

            {/* Content */}
            <View style={styles.content}>
                <View style={styles.topRow}>
                    <Text style={styles.name} numberOfLines={1}>
                        {provider.name}
                    </Text>
                    <View style={[styles.categoryBadge, { backgroundColor: categoryColor + '20' }]}>
                        <Text style={[styles.categoryText, { color: categoryColor }]}>
                            {categoryIcon} {provider.category}
                        </Text>
                    </View>
                </View>

                <Text style={styles.specialization}>{provider.specialization}</Text>

                <View style={styles.metaRow}>
                    <View style={styles.metaItem}>
                        <Text style={styles.metaLabel}>⭐ {provider.rating}</Text>
                    </View>
                    <View style={styles.dot} />
                    <View style={styles.metaItem}>
                        <Text style={styles.metaLabel}>🕐 {provider.experience}</Text>
                    </View>
                    <View style={styles.dot} />
                    <View style={styles.metaItem}>
                        <Text style={styles.metaLabel}>{provider.fee}</Text>
                    </View>
                </View>
            </View>

            {/* Chevron */}
            <Text style={styles.chevron}>›</Text>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderRadius: 16,
        padding: SPACING.md,
        marginBottom: SPACING.md,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 1,
        shadowRadius: 8,
        elevation: 3,
    },
    avatar: {
        width: 62,
        height: 62,
        borderRadius: 31,
        backgroundColor: COLORS.divider,
        marginRight: SPACING.md,
    },
    content: {
        flex: 1,
        justifyContent: 'center',
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 3,
    },
    name: {
        fontSize: FONT_SIZES.md,
        fontWeight: '700',
        color: COLORS.textPrimary,
        flex: 1,
        marginRight: SPACING.sm,
    },
    categoryBadge: {
        borderRadius: 20,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    categoryText: {
        fontSize: FONT_SIZES.xs,
        fontWeight: '600',
    },
    specialization: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
        marginBottom: 6,
    },
    metaRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    metaItem: {},
    metaLabel: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textSecondary,
    },
    dot: {
        width: 3,
        height: 3,
        borderRadius: 2,
        backgroundColor: COLORS.textMuted,
        marginHorizontal: 6,
    },
    chevron: {
        fontSize: 24,
        color: COLORS.textMuted,
        marginLeft: SPACING.sm,
    },
});

export default ProviderCard;
