/**
 * MyAppointmentsScreen
 * Shows all confirmed appointments for the current user
 */

import React, { useEffect, useCallback } from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AppointmentCard from '../../components/AppointmentCard';
import EmptyState from '../../components/EmptyState';
import LoadingSpinner from '../../components/LoadingSpinner';
import useAppointments from '../../hooks/useAppointments';
import { COLORS, FONT_SIZES, SPACING } from '../../utils/constants';

const MyAppointmentsScreen = ({ user }) => {
    const { appointments, loading, fetchAppointments, cancel } = useAppointments(user?.id);

    // Reload whenever screen comes into focus (e.g., after booking)
    useFocusEffect(
        useCallback(() => {
            fetchAppointments();
        }, [fetchAppointments])
    );

    const handleCancel = async (appointmentId) => {
        await cancel(appointmentId);
    };

    if (loading && appointments.length === 0) {
        return <LoadingSpinner fullScreen message="Loading appointments..." />;
    }

    return (
        <View style={styles.container}>
            {/* Header */}
            <View style={styles.header}>
                <Text style={styles.headerTitle}>My Appointments</Text>
                <Text style={styles.headerSub}>
                    {appointments.length} active booking{appointments.length !== 1 ? 's' : ''}
                </Text>
            </View>

            <FlatList
                data={appointments}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <AppointmentCard appointment={item} onCancel={handleCancel} />
                )}

                contentContainerStyle={styles.listContent}
                showsVerticalScrollIndicator={false}
                refreshControl={
                    <RefreshControl
                        refreshing={loading}
                        onRefresh={fetchAppointments}
                        colors={[COLORS.primary]}
                        tintColor={COLORS.primary}
                    />
                }
                ListEmptyComponent={
                    <EmptyState
                        emoji="📭"
                        title="No Appointments Yet"
                        subtitle="Browse providers and book your first appointment!"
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
        backgroundColor: COLORS.primary,
        paddingHorizontal: SPACING.lg,
        paddingTop: SPACING.xxl,
        paddingBottom: SPACING.xl,
    },
    headerTitle: {
        fontSize: FONT_SIZES.xxl,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    headerSub: {
        fontSize: FONT_SIZES.sm,
        color: 'rgba(255,255,255,0.8)',
        marginTop: 4,
    },
    listContent: {
        padding: SPACING.lg,
        paddingTop: SPACING.md,
        flexGrow: 1,
    },
});

export default MyAppointmentsScreen;
