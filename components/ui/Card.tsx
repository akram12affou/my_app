import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors, Gradients } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, TouchableOpacity, View, ViewStyle } from 'react-native';

interface CardProps {
    children: React.ReactNode;
    style?: ViewStyle;
    variant?: 'default' | 'gradient' | 'glass';
    onPress?: () => void;
    isWishlisted?: boolean;
    onToggleWishlist?: () => void;
}

export function Card({ children, style, variant = 'default', onPress, isWishlisted, onToggleWishlist }: CardProps) {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    const content = (
        <View style={[styles.content]}>
            {onToggleWishlist && (
                <TouchableOpacity onPress={onToggleWishlist} style={styles.heartButton}>
                    <IconSymbol
                        name={isWishlisted ? "heart.fill" : "heart"}
                        size={24}
                        color={isWishlisted ? "#FF3B30" : (variant === 'gradient' ? '#FFF' : '#000')}
                    />
                </TouchableOpacity>
            )}
            {children}
        </View>
    );

    const Container = onPress ? TouchableOpacity : View;

    if (variant === 'gradient') {
        const gradientColors = Gradients[colorScheme].card;
        return (
            <Container activeOpacity={0.8} onPress={onPress} style={[styles.card, styles.shadow, style]}>
                <LinearGradient
                    colors={gradientColors as unknown as readonly [string, string, ...string[]]}
                    style={styles.gradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    {content}
                </LinearGradient>
            </Container>
        );
    }

    return (
        <Container
            activeOpacity={0.8}
            onPress={onPress}
            style={[
                styles.card,
                styles.shadow,
                { backgroundColor: theme.card, borderColor: theme.border, borderWidth: 1 },
                style
            ]}
        >
            {content}
        </Container>
    );
}

const styles = StyleSheet.create({
    card: {
        borderRadius: 20,
        overflow: 'hidden',
        marginVertical: 10,
    },
    gradient: {
        padding: 20,
        width: '100%',
    },
    content: {
        padding: 20,
    },
    shadow: {
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.1,
        shadowRadius: 12,
        elevation: 5,
    },
    heartButton: {
        position: 'absolute',
        top: 15,
        right: 15,
        zIndex: 10,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 20,
        padding: 5,
    },
});
