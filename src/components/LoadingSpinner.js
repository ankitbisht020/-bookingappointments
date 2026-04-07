/**
 * LoadingSpinner Component
 * Full-screen or inline loading indicator
 */

import React from 'react';
import { View, ActivityIndicator, Text, StyleSheet } from 'react-native';
import { COLORS, FONT_SIZES, SPACING } from '../utils/constants';

const LoadingSpinner = ({ fullScreen = false, message = 'Loading...' }) => {
    if (fullScreen) {
        return (
            <View style={styles.fullScreen}>
                <ActivityIndicator size="large" color={COLORS.primary} />
                <Text style={styles.message}>{message}</Text>
            </View>
        );
    }

    return (
        <View style={styles.inline}>
            <ActivityIndicator size="small" color={COLORS.primary} />
            <Text style={styles.inlineText}>{message}</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    fullScreen: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    message: {
        marginTop: SPACING.sm,
        fontSize: FONT_SIZES.md,
        color: COLORS.textSecondary,
    },
    inline: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: SPACING.md,
    },
    inlineText: {
        marginLeft: SPACING.sm,
        fontSize: FONT_SIZES.sm,
        color: COLORS.textSecondary,
    },
});

export default LoadingSpinner;
