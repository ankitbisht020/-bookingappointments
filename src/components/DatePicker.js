/**
 * DatePicker Component
 * Horizontal scroll of upcoming dates; user taps to select
 */

import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../utils/constants';
import { formatDateKey, getDayName } from '../utils/helpers';

const DatePicker = ({ dates, selectedDateKey, onSelect }) => {
    return (
        <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollContainer}
        >
            {dates.map((date) => {
                const key = formatDateKey(date);
                const isSelected = key === selectedDateKey;
                const day = getDayName(date);
                const dayNum = date.getDate();
                const month = date.toLocaleDateString('en-IN', { month: 'short' });
                const isToday =
                    formatDateKey(date) === formatDateKey(new Date());

                return (
                    <TouchableOpacity
                        key={key}
                        style={[styles.dateCard, isSelected && styles.selectedCard]}
                        onPress={() => onSelect(date)}
                        activeOpacity={0.8}
                    >
                        <Text style={[styles.dayText, isSelected && styles.selectedText]}>{day}</Text>
                        <Text style={[styles.dateNum, isSelected && styles.selectedText]}>{dayNum}</Text>
                        <Text style={[styles.monthText, isSelected && styles.selectedText]}>{month}</Text>
                        {isToday && (
                            <View style={[styles.todayDot, isSelected && styles.todayDotSelected]} />
                        )}
                    </TouchableOpacity>
                );
            })}
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    scrollContainer: {
        paddingVertical: SPACING.xs,
        paddingRight: SPACING.md,
    },
    dateCard: {
        width: 58,
        alignItems: 'center',
        backgroundColor: COLORS.surface,
        borderRadius: 14,
        paddingVertical: SPACING.sm + 2,
        marginRight: SPACING.sm,
        borderWidth: 1.5,
        borderColor: COLORS.border,
        shadowColor: COLORS.shadow,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.7,
        shadowRadius: 4,
        elevation: 2,
    },
    selectedCard: {
        backgroundColor: COLORS.primary,
        borderColor: COLORS.primaryDark,
        shadowColor: COLORS.primary,
        shadowOpacity: 0.5,
        elevation: 5,
    },
    dayText: {
        fontSize: FONT_SIZES.xs,
        fontWeight: '600',
        color: COLORS.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
    },
    dateNum: {
        fontSize: FONT_SIZES.xl,
        fontWeight: '800',
        color: COLORS.textPrimary,
        marginVertical: 2,
    },
    monthText: {
        fontSize: FONT_SIZES.xs,
        color: COLORS.textSecondary,
        fontWeight: '500',
    },
    selectedText: {
        color: '#FFFFFF',
    },
    todayDot: {
        width: 5,
        height: 5,
        borderRadius: 3,
        backgroundColor: COLORS.primary,
        marginTop: 3,
    },
    todayDotSelected: {
        backgroundColor: '#FFFFFF',
    },
});

export default DatePicker;
