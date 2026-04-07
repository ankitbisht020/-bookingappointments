/**
 * AppointmentCard Component
 * Displays a single appointment in "My Appointments" screen
 */

import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
} from 'react-native';
import ProviderCard from './ProviderCard';
import { COLORS, FONT_SIZES, SPACING, CATEGORY_COLORS, CATEGORY_ICONS } from '../utils/constants';


const handleProviderPress = (provider) => {
    navigation.navigate('ProviderDetail', { provider });
};


const AppointmentCard = ({ appointment, onCancel }) => {
    const categoryColor =
        CATEGORY_COLORS[appointment.providerCategory] || CATEGORY_COLORS.Default;
    const categoryIcon =
        CATEGORY_ICONS[appointment.providerCategory] || CATEGORY_ICONS.Default;

    const handleCancel = () => {
        Alert.alert(
            'Cancel Appointment',
            `Are you sure you want to cancel your appointment with ${appointment.providerName}?`,
            [
                { text: 'Keep It', style: 'cancel' },
                {
                    text: 'Cancel Booking',
                    style: 'destructive',
                    onPress: () => onCancel(appointment.id),
                },
            ]
        );
    };

    return (
        <View style={styles.card}>
            {/* Left color accent */}
            <View style={[styles.accent, { backgroundColor: categoryColor }]} />

            <View style={styles.content}>
                {/* Top row: name + badge */}
                <View style={styles.topRow}>
                    <Text style={styles.providerName} numberOfLines={1}>
                        {appointment.providerName}
                    </Text>
                    <View style={[styles.badge, { backgroundColor: categoryColor + '20' }]}>
                        <Text style={[styles.badgeText, { color: categoryColor }]}>
                            {categoryIcon} {appointment.providerCategory}
                        </Text>
                    </View>
                </View>

                {/* Date & Time */}
                <View style={styles.detailRow}>
                    <Text style={styles.detailIcon}>📅</Text>
                    <Text style={styles.detailText}>{appointment.dateLabel}</Text>
                </View>
                <View style={styles.detailRow}>
                    <Text style={styles.detailIcon}>🕐</Text>
                    <Text style={styles.detailText}>{appointment.timeSlot}</Text>
                </View>

                {/* Status + Cancel */}
                <View style={styles.bottomRow}>
                    <View style={styles.statusBadge}>
                        <View style={styles.statusDot} />
                        <Text style={styles.statusText}>Confirmed</Text>
                    </View>
                    <TouchableOpacity style={styles.cancelBtn} onPress={handleCancel}>
                        <Text style={styles.cancelText}>Cancel</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        backgroundColor: COLORS.surface,
        borderRadius: 16,
        marginBottom: SPACING.md,
        overflow: 'hidden',
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 1,
        shadowRadius: 8,
        elevation: 3,
    },
    accent: {
        width: 5,
    },
    content: {
        flex: 1,
        padding: SPACING.md,
    },
    topRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: SPACING.sm,
    },
    providerName: {
        fontSize: FONT_SIZES.md,
        fontWeight: '700',
        color: COLORS.textPrimary,
        flex: 1,
        marginRight: SPACING.sm,
    },
    badge: {
        borderRadius: 20,
        paddingHorizontal: 8,
        paddingVertical: 3,
    },
    badgeText: {
        fontSize: FONT_SIZES.xs,
        fontWeight: '600',
    },
    detailRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 4,
    },
    detailIcon: {
        fontSize: 13,
        marginRight: 6,
    },
    detailText: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
    },
    bottomRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginTop: SPACING.sm,
        paddingTop: SPACING.sm,
        borderTopWidth: 1,
        borderTopColor: COLORS.divider,
    },
    statusBadge: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    statusDot: {
        width: 7,
        height: 7,
        borderRadius: 4,
        backgroundColor: COLORS.success,
        marginRight: 5,
    },
    statusText: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.success,
        fontWeight: '600',
    },
    cancelBtn: {
        backgroundColor: COLORS.error + '15',
        paddingHorizontal: 14,
        paddingVertical: 5,
        borderRadius: 20,
    },
    cancelText: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.error,
        fontWeight: '700',
    },
});

export default AppointmentCard;
