import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { ActivityIndicator, StyleSheet, Text, TextStyle, TouchableOpacity, ViewStyle } from 'react-native';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    style?: ViewStyle;
    textStyle?: TextStyle;
    loading?: boolean;
    disabled?: boolean;
}

export function Button({ title, onPress, variant = 'primary', style, textStyle, loading, disabled }: ButtonProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    // Primary: Solid Black/White High Contrast
    if (variant === 'primary') {
        return (
            <TouchableOpacity
                onPress={onPress}
                activeOpacity={0.9}
                disabled={disabled || loading}
                style={[styles.container, styles.primary, style, disabled && { opacity: 0.5 }]}
            >
                {loading ? <ActivityIndicator color="#FFF" /> : (
                    <Text style={[styles.text, { color: '#FFF' }, textStyle]}>{title}</Text>
                )}
            </TouchableOpacity>
        );
    }

    // Outline: Sharp Border
    return (
        <TouchableOpacity
            onPress={onPress}
            activeOpacity={0.8}
            disabled={disabled || loading}
            style={[
                styles.container,
                styles.outline,
                { borderColor: theme.text },
                style,
                disabled && { opacity: 0.5 }
            ]}
        >
            {loading ? <ActivityIndicator color={theme.text} /> : (
                <Text style={[styles.text, { color: theme.text }, textStyle]}>{title}</Text>
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        borderRadius: 0, // Luxury Sharp Corners
        overflow: 'hidden',
        marginVertical: 8,
        minHeight: 50,
    },
    primary: {
        backgroundColor: '#000', // PURE BLACK
        paddingVertical: 16,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
    },
    outline: {
        paddingVertical: 16,
        paddingHorizontal: 24,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1.5,
        backgroundColor: 'transparent',
    },
    text: {
        fontSize: 16,
        fontWeight: '800', // Boldest
        letterSpacing: 1.5, // Luxury Spacing
        textTransform: 'uppercase',
    },
});
