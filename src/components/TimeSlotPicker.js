/**
 * TimeSlotPicker Component
 * Displays a grid of time slots; highlights selected and disables booked
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../utils/constants';

const TimeSlotPicker = ({ slots, bookedSlots, selectedSlot, onSelect }) => {
    return (
        <View style={styles.grid}>
            {slots.map((slot) => {
                const isBooked = bookedSlots.includes(slot);
                const isSelected = selectedSlot === slot;

                return (
                    <TouchableOpacity
                        key={slot}
                        style={[
                            styles.slot,
                            isBooked && styles.bookedSlot,
                            isSelected && styles.selectedSlot,
                        ]}
                        onPress={() => !isBooked && onSelect(slot)}
                        disabled={isBooked}
                        activeOpacity={0.75}
                    >
                        <Text
                            style={[
                                styles.slotText,
                                isBooked && styles.bookedSlotText,
                                isSelected && styles.selectedSlotText,
                            ]}
                        >
                            {slot}
                        </Text>
                        {isBooked && <Text style={styles.bookedLabel}>Booked</Text>}
                    </TouchableOpacity>
                );
            })}
        </View>
    );
};

const styles = StyleSheet.create({
    grid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: SPACING.sm,
    },
    slot: {
        width: '30%',
        backgroundColor: COLORS.primaryLight,
        borderRadius: 12,
        paddingVertical: SPACING.sm + 2,
        paddingHorizontal: SPACING.xs,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        borderColor: 'transparent',
        minHeight: 52,
    },
    selectedSlot: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primaryDark,
        shadowColor: COLORS.primary,
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.4,
        shadowRadius: 6,
        elevation: 4,
    },
    bookedSlot: {
        backgroundColor: COLORS.divider,
        borderColor: COLORS.border,
    },
    slotText: {
        fontSize: FONT_SIZES.xs + 1,
        fontWeight: '600',
        color: COLORS.primary,
        textAlign: 'center',
    },
    selectedSlotText: {
        color: '#FFFFFF',
    },
    bookedSlotText: {
        color: COLORS.textMuted,
    },
    bookedLabel: {
        fontSize: 9,
        color: COLORS.textMuted,
        marginTop: 2,
    },
});

export default TimeSlotPicker;
