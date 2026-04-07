/**
 * ProviderDetailScreen
 * Shows full provider info and a "Book Appointment" button
 */

import React from 'react';
import {
    View,
    Text,
    Image,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING, CATEGORY_COLORS, CATEGORY_ICONS } from '../../utils/constants';

const ProviderDetailScreen = ({ route, navigation }) => {
    const { provider } = route.params;
    const categoryColor = CATEGORY_COLORS[provider.category] || CATEGORY_COLORS.Default;
    const categoryIcon = CATEGORY_ICONS[provider.category] || CATEGORY_ICONS.Default;

    const handleBook = () => {
        navigation.navigate('Booking', { provider });
    };

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Hero Banner */}
                <View style={[styles.heroBanner, { backgroundColor: categoryColor }]}>
                    <Image source={{ uri: provider.image }} style={styles.avatar} />
                </View>

                {/* Profile Card */}
                <View style={styles.profileCard}>
                    <Text style={styles.name}>{provider.name}</Text>
                    <View style={[styles.categoryBadge, { backgroundColor: categoryColor + '20' }]}>
                        <Text style={[styles.categoryText, { color: categoryColor }]}>
                            {categoryIcon} {provider.category} · {provider.specialization}
                        </Text>
                    </View>

                    {/* Stats Row */}
                    <View style={styles.statsRow}>
                        <View style={styles.statBox}>
                            <Text style={styles.statValue}>⭐ {provider.rating}</Text>
                            <Text style={styles.statLabel}>Rating</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statBox}>
                            <Text style={styles.statValue}>{provider.experience}</Text>
                            <Text style={styles.statLabel}>Experience</Text>
                        </View>
                        <View style={styles.statDivider} />
                        <View style={styles.statBox}>
                            <Text style={styles.statValue}>{provider.fee}</Text>
                            <Text style={styles.statLabel}>Per Session</Text>
                        </View>
                    </View>
                </View>

                {/* About Section */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>About</Text>
                    <Text style={styles.description}>{provider.description}</Text>
                </View>

                {/* Available Days */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Available Days</Text>
                    <View style={styles.daysRow}>
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => {
                            const isAvail = provider.availableDays.includes(day);
                            return (
                                <View
                                    key={day}
                                    style={[
                                        styles.dayChip,
                                        isAvail && { backgroundColor: categoryColor + '20', borderColor: categoryColor },
                                    ]}
                                >
                                    <Text
                                        style={[styles.dayText, isAvail && { color: categoryColor, fontWeight: '700' }]}
                                    >
                                        {day}
                                    </Text>
                                </View>
                            );
                        })}
                    </View>
                </View>

                <View style={{ height: 120 }} />
            </ScrollView>

            {/* Sticky Book Button */}
            <View style={styles.footer}>
                <TouchableOpacity style={[styles.bookBtn, { backgroundColor: categoryColor }]} onPress={handleBook}>
                    <Text style={styles.bookBtnText}>📅  Book Appointment</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    heroBanner: {
        height: 110,
        alignItems: 'center',
        justifyContent: 'flex-end',
        paddingBottom: 0,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 4,
        borderColor: '#FFFFFF',
        marginBottom: -50,
        backgroundColor: COLORS.divider,
    },
    profileCard: {
        backgroundColor: COLORS.surface,
        marginHorizontal: SPACING.lg,
        borderRadius: 20,
        padding: SPACING.lg,
        paddingTop: SPACING.xxl + SPACING.sm,
        marginTop: 50,
        alignItems: 'center',
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 12,
        elevation: 5,
    },
    name: {
        fontSize: FONT_SIZES.xxl,
        fontWeight: '800',
        color: COLORS.textPrimary,
        textAlign: 'center',
        marginBottom: SPACING.xs,
    },
    categoryBadge: {
        borderRadius: 20,
        paddingHorizontal: 14,
        paddingVertical: 5,
        marginBottom: SPACING.md,
    },
    categoryText: {
        fontSize: FONT_SIZES.sm,
        fontWeight: '600',
    },
    statsRow: {
        flexDirection: 'row',
        borderTopWidth: 1,
        borderTopColor: COLORS.divider,
        paddingTop: SPACING.md,
        width: '100%',
    },
    statBox: {
        flex: 1,
        alignItems: 'center',
    },
    statValue: {
        fontSize: FONT_SIZES.md,
        fontWeight: '800',
        color: COLORS.textPrimary,
        marginBottom: 2,
    },
    statLabel: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textSecondary,
    },
    statDivider: {
        width: 1,
        backgroundColor: COLORS.border,
    },
    section: {
        margin: SPACING.lg,
        marginTop: SPACING.md,
    },
    sectionTitle: {
        fontSize: FONT_SIZES.lg,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: SPACING.sm,
    },
    description: {
        fontSize: FONT_SIZES.md,
        color: COLORS.textSecondary,
        lineHeight: 24,
    },
    daysRow: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.sm,
    },
    dayChip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 8,
        borderWidth: 1.5,
        borderColor: COLORS.border,
        backgroundColor: COLORS.divider,
    },
    dayText: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: SPACING.lg,
        backgroundColor: COLORS.surface,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -3 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
        elevation: 8,
    },
    bookBtn: {
        borderRadius: 16,
        paddingVertical: SPACING.md,
        alignItems: 'center',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 5,
    },
    bookBtnText: {
        color: '#FFFFFF',
        fontSize: FONT_SIZES.lg,
        fontWeight: '700',
    },
});

export default ProviderDetailScreen;
