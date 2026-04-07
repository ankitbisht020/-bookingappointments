/**
 * ProfileScreen
 * Shows user info and logout button
 */

import React from 'react';
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ScrollView,
} from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../../utils/constants';

const ProfileScreen = ({ user, onLogout }) => {
    const handleLogout = () => {
        Alert.alert(
            'Sign Out',
            'Are you sure you want to sign out?',
            [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Sign Out', style: 'destructive', onPress: onLogout },
            ]
        );
    };

    const initials = user?.name
        ? user.name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2)
        : '?';

    // Menu items (visual only — extend as needed)
    const menuItems = [
        { icon: '👤', label: 'Edit Profile', color: COLORS.primary },
        { icon: '🔔', label: 'Notifications', color: '#F39C12' },
        { icon: '🔒', label: 'Privacy & Security', color: '#27AE60' },
        { icon: '❓', label: 'Help & Support', color: '#8E44AD' },
        { icon: 'ℹ️', label: 'About App', color: '#16A085' },
    ];

    return (
        <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
            {/* Profile Header */}
            <View style={styles.header}>
                <View style={styles.avatarCircle}>
                    <Text style={styles.avatarText}>{initials}</Text>
                </View>
                <Text style={styles.name}>{user?.name}</Text>
                <Text style={styles.email}>{user?.email}</Text>
                <View style={styles.memberBadge}>
                    <Text style={styles.memberText}>✅ Verified Member</Text>
                </View>
            </View>

            {/* Account Info Card */}
            <View style={styles.infoCard}>
                <Text style={styles.cardTitle}>Account Details</Text>
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Full Name</Text>
                    <Text style={styles.infoValue}>{user?.name}</Text>
                </View>
                <View style={styles.infoDivider} />
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>Email</Text>
                    <Text style={styles.infoValue}>{user?.email}</Text>
                </View>
                <View style={styles.infoDivider} />
                <View style={styles.infoRow}>
                    <Text style={styles.infoLabel}>User ID</Text>
                    <Text style={[styles.infoValue, styles.idText]} numberOfLines={1}>
                        {user?.id?.slice(0, 16)}...
                    </Text>
                </View>
            </View>

            {/* Menu Items */}
            <View style={styles.menuCard}>
                {menuItems.map((item, index) => (
                    <TouchableOpacity key={index} style={styles.menuItem} activeOpacity={0.7}>
                        <View style={[styles.menuIconBox, { backgroundColor: item.color + '18' }]}>
                            <Text style={styles.menuIcon}>{item.icon}</Text>
                        </View>
                        <Text style={styles.menuLabel}>{item.label}</Text>
                        <Text style={styles.menuChevron}>›</Text>
                    </TouchableOpacity>
                ))}
            </View>

            {/* Logout Button */}
            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                <Text style={styles.logoutIcon}>🚪</Text>
                <Text style={styles.logoutText}>Sign Out</Text>
            </TouchableOpacity>

            <Text style={styles.version}>ScheduleApp v1.0.0</Text>
            <View style={{ height: SPACING.xl }} />
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    header: {
        backgroundColor: COLORS.primary,
        alignItems: 'center',
        paddingTop: SPACING.xl,
        paddingBottom: SPACING.xxl + SPACING.md,
    },
    avatarCircle: {
        width: 90,
        height: 90,
        borderRadius: 45,
        backgroundColor: 'rgba(255,255,255,0.25)',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: SPACING.md,
        borderWidth: 3,
        borderColor: 'rgba(255,255,255,0.5)',
    },
    avatarText: {
        fontSize: 32,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    name: {
        fontSize: FONT_SIZES.xxl,
        fontWeight: '800',
        color: '#FFFFFF',
        marginBottom: 4,
    },
    email: {
        fontSize: FONT_SIZES.sm,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: SPACING.sm,
    },
    memberBadge: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20,
        paddingHorizontal: 14,
        paddingVertical: 5,
    },
    memberText: {
        fontSize: FONT_SIZES.xs,
        color: '#FFFFFF',
        fontWeight: '600',
    },
    infoCard: {
        backgroundColor: COLORS.surface,
        margin: SPACING.lg,
        marginTop: -SPACING.lg,
        borderRadius: 20,
        padding: SPACING.md,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 1,
        shadowRadius: 12,
        elevation: 5,
    },
    cardTitle: {
        fontSize: FONT_SIZES.md,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: SPACING.sm,
    },
    infoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 10,
    },
    infoDivider: {
        height: 1,
        backgroundColor: COLORS.divider,
    },
    infoLabel: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
    },
    infoValue: {
        fontSize: FONT_SIZES.sm,
        fontWeight: '600',
        color: COLORS.textPrimary,
        maxWidth: '60%',
        textAlign: 'right',
    },
    idText: {
        fontFamily: 'monospace',
        fontSize: FONT_SIZES.xs,
        color: COLORS.textMuted,
    },
    menuCard: {
        backgroundColor: COLORS.surface,
        marginHorizontal: SPACING.lg,
        borderRadius: 20,
        overflow: 'hidden',
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 1,
        shadowRadius: 8,
        elevation: 3,
        marginBottom: SPACING.md,
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: SPACING.md,
        paddingVertical: 14,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.divider,
    },
    menuIconBox: {
        width: 38,
        height: 38,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: SPACING.md,
    },
    menuIcon: {
        fontSize: 18,
    },
    menuLabel: {
        flex: 1,
        fontSize: FONT_SIZES.md,
        color: COLORS.textPrimary,
        fontWeight: '500',
    },
    menuChevron: {
        fontSize: 22,
        color: COLORS.textMuted,
    },
    logoutBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: SPACING.lg,
        backgroundColor: COLORS.error + '15',
        borderRadius: 16,
        paddingVertical: SPACING.md,
        borderWidth: 1.5,
        borderColor: COLORS.error + '40',
    },
    logoutIcon: {
        fontSize: 20,
        marginRight: SPACING.sm,
    },
    logoutText: {
        fontSize: FONT_SIZES.lg,
        fontWeight: '700',
        color: COLORS.error,
    },
    version: {
        textAlign: 'center',
        fontSize: FONT_SIZES.xs,
        color: COLORS.textMuted,
        marginTop: SPACING.md,
    },
});

export default ProfileScreen;
