/**
 * BookingScreen
 * Lets user select a date and time slot to book an appointment
 */

import React, { useState, useEffect, useCallback } from 'react';
import {
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    StyleSheet,
    Alert,
    ActivityIndicator,
} from 'react-native';
import DatePicker from '../../components/DatePicker';
import TimeSlotPicker from '../../components/TimeSlotPicker';
import useAppointments from '../../hooks/useAppointments';
import { COLORS, FONT_SIZES, SPACING, CATEGORY_COLORS } from '../../utils/constants';
import { TIME_SLOTS } from '../../data/providers';
import { getNextDates, formatDateKey, formatDate } from '../../utils/helpers';

const DATES = getNextDates(14);

const BookingScreen = ({ route, navigation, user }) => {
    const { provider } = route.params;
    const categoryColor = CATEGORY_COLORS[provider.category] || COLORS.primary;

    const [selectedDate, setSelectedDate] = useState(DATES[0]);
    const [selectedSlot, setSelectedSlot] = useState(null);
    const [bookedSlots, setBookedSlots] = useState([]);
    const [slotsLoading, setSlotsLoading] = useState(false);
    const [booking, setBooking] = useState(false);

    const { book, getBookedSlots } = useAppointments(user?.id);

    // Load booked slots whenever date changes
    const loadBookedSlots = useCallback(async () => {
        setSlotsLoading(true);
        setSelectedSlot(null);
        const dateKey = formatDateKey(selectedDate);
        const slots = await getBookedSlots(provider.id, dateKey);
        setBookedSlots(slots);
        setSlotsLoading(false);
    }, [selectedDate, provider.id, getBookedSlots]);

    useEffect(() => {
        loadBookedSlots();
    }, [loadBookedSlots]);

    const handleConfirmBooking = async () => {
        if (!selectedSlot) {
            Alert.alert('Select a Time Slot', 'Please choose an available time slot to proceed.');
            return;
        }

        setBooking(true);
        const result = await book({
            userId: user.id,
            userName: user.name,
            providerId: provider.id,
            providerName: provider.name,
            providerCategory: provider.category,
            dateKey: formatDateKey(selectedDate),
            dateLabel: formatDate(selectedDate),
            timeSlot: selectedSlot,
        });

        setBooking(false);

        if (result.success) {
            Alert.alert(
                '🎉 Booking Confirmed!',
                `Your appointment with ${provider.name} is confirmed for ${formatDate(selectedDate)} at ${selectedSlot}.`,
                [
                    {
                        text: 'View Appointments',
                        onPress: () => navigation.navigate('MyAppointments'),
                    },
                    { text: 'Done', onPress: () => navigation.goBack() },
                ]
            );
        } else {
            Alert.alert('Booking Failed', result.error);
            // Reload slots in case of conflict
            await loadBookedSlots();
        }
    };

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Provider Info Header */}
                <View style={[styles.providerHeader, { backgroundColor: categoryColor }]}>
                    <Text style={styles.headerLabel}>Booking with</Text>
                    <Text style={styles.providerName}>{provider.name}</Text>
                    <Text style={styles.providerSpec}>{provider.specialization}</Text>
                </View>

                <View style={styles.body}>
                    {/* Date Selection */}
                    <Text style={styles.sectionTitle}>Select Date</Text>
                    <DatePicker
                        dates={DATES}
                        selectedDateKey={formatDateKey(selectedDate)}
                        onSelect={setSelectedDate}
                    />

                    {/* Time Slot Selection */}
                    <Text style={[styles.sectionTitle, { marginTop: SPACING.lg }]}>Select Time Slot</Text>

                    {slotsLoading ? (
                        <View style={styles.slotsLoading}>
                            <ActivityIndicator color={COLORS.primary} />
                            <Text style={styles.slotsLoadingText}>Checking availability...</Text>
                        </View>
                    ) : (
                        <TimeSlotPicker
                            slots={TIME_SLOTS}
                            bookedSlots={bookedSlots}
                            selectedSlot={selectedSlot}
                            onSelect={setSelectedSlot}
                        />
                    )}

                    {/* Selected Summary */}
                    {selectedSlot && (
                        <View style={styles.summaryBox}>
                            <Text style={styles.summaryTitle}>Booking Summary</Text>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>📋 Provider</Text>
                                <Text style={styles.summaryValue}>{provider.name}</Text>
                            </View>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>📅 Date</Text>
                                <Text style={styles.summaryValue}>{formatDate(selectedDate)}</Text>
                            </View>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>🕐 Time</Text>
                                <Text style={styles.summaryValue}>{selectedSlot}</Text>
                            </View>
                            <View style={styles.summaryRow}>
                                <Text style={styles.summaryLabel}>💰 Fee</Text>
                                <Text style={styles.summaryValue}>{provider.fee}</Text>
                            </View>
                        </View>
                    )}

                    <View style={{ height: 100 }} />
                </View>
            </ScrollView>

            {/* Confirm Button */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[
                        styles.confirmBtn,
                        { backgroundColor: categoryColor },
                        (!selectedSlot || booking) && styles.btnDisabled,
                    ]}
                    onPress={handleConfirmBooking}
                    disabled={!selectedSlot || booking}
                >
                    {booking ? (
                        <ActivityIndicator color="#FFF" />
                    ) : (
                        <Text style={styles.confirmBtnText}>Confirm Booking</Text>
                    )}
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
    providerHeader: {
        padding: SPACING.lg,
        paddingBottom: SPACING.xl,
    },
    headerLabel: {
        fontSize: FONT_SIZES.sm,
        color: 'rgba(255,255,255,0.8)',
        marginBottom: 4,
    },
    providerName: {
        fontSize: FONT_SIZES.xxl,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    providerSpec: {
        fontSize: FONT_SIZES.sm,
        color: 'rgba(255,255,255,0.85)',
        marginTop: 2,
    },
    body: {
        padding: SPACING.lg,
    },
    sectionTitle: {
        fontSize: FONT_SIZES.lg,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: SPACING.sm,
    },
    slotsLoading: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: SPACING.md,
    },
    slotsLoadingText: {
        marginLeft: SPACING.sm,
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
    },
    summaryBox: {
        backgroundColor: COLORS.surface,
        borderRadius: 16,
        padding: SPACING.md,
        marginTop: SPACING.lg,
        borderWidth: 1,
        borderColor: COLORS.border,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 1,
        shadowRadius: 8,
        elevation: 3,
    },
    summaryTitle: {
        fontSize: FONT_SIZES.md,
        fontWeight: '700',
        color: COLORS.textPrimary,
        marginBottom: SPACING.sm,
        paddingBottom: SPACING.sm,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.divider,
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 6,
    },
    summaryLabel: {
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
    },
    summaryValue: {
        fontSize: FONT_SIZES.sm,
        fontWeight: '600',
        color: COLORS.textPrimary,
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
    confirmBtn: {
        borderRadius: 16,
        paddingVertical: SPACING.md,
        alignItems: 'center',
        elevation: 5,
    },
    btnDisabled: {
        opacity: 0.5,
    },
    confirmBtnText: {
        color: '#FFFFFF',
        fontSize: FONT_SIZES.lg,
        fontWeight: '700',
    },
});

export default BookingScreen;
