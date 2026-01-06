import { getWishlist, toggleWishlist, WishlistItem } from '@/api/wishlist';
import { Card } from '@/components/ui/Card';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ScreenLayout } from '@/components/ui/ScreenLayout';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { AUTH_STATE } from '@/data/mockData';
// ...

export default function WishlistScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    const [wishlist, setWishlist] = useState<WishlistItem[]>([]);
    const [loading, setLoading] = useState(true);

    useFocusEffect(
        React.useCallback(() => {
            if (!AUTH_STATE.isLoggedIn) {
                Alert.alert('Login Required', 'Please login to view your wishlist.', [
                    { text: 'Cancel', onPress: () => router.back() },
                    { text: 'Login', onPress: () => router.push('/(tabs)/me') }
                ]);
                setLoading(false);
                return;
            }
            fetchWishlist();
        }, [])
    );

    // fetchWishlist definition...
    const fetchWishlist = async () => {
        setLoading(true);
        const data = await getWishlist();
        setWishlist(data);
        setLoading(false);
    };

    const handleToggle = async (productId: number) => {
        try {
            await toggleWishlist(productId);
            // Refresh list
            fetchWishlist();
        } catch (error) {
            Alert.alert('Error', 'Failed to update wishlist.');
        }
    };

    return (
        <ScreenLayout style={{ paddingHorizontal: 0 }}>
            {/* Header */}
            <View style={[styles.header, { backgroundColor: theme.background }]}>
                <TouchableOpacity onPress={() => router.back()} style={{ padding: 10 }}>
                    <IconSymbol name="chevron.left" size={24} color={theme.text} />
                </TouchableOpacity>
                <Text style={[styles.title, { color: theme.text }]}>MY WISHLIST</Text>
                <View style={{ width: 44 }} />
            </View>

            {loading ? (
                <View style={styles.center}>
                    <ActivityIndicator size="large" color={theme.text} />
                </View>
            ) : wishlist.length > 0 ? (
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    {wishlist.map((item) => (
                        <Card
                            key={item.id}
                            isWishlisted={true}
                            onToggleWishlist={() => handleToggle(item.product_id)}
                            onPress={() => router.push(`/details/${item.product_id}`)}
                        >
                            <View>
                                <Text style={[styles.productTitle, { color: theme.text }]}>{item.product.title}</Text>
                                <Text style={[styles.productPrice, { color: theme.text }]}>${item.product.price}</Text>
                            </View>
                        </Card>
                    ))}
                </ScrollView>
            ) : (
                <View style={styles.center}>
                    <IconSymbol name="heart" size={50} color={theme.icon} />
                    <Text style={[styles.emptyText, { color: theme.icon }]}>Your wishlist is empty.</Text>
                </View>
            )}
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingTop: 60,
        paddingBottom: 20,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 2,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 100,
    },
    scrollContent: {
        padding: 20,
    },
    productTitle: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 5,
    },
    productPrice: {
        fontSize: 14,
        fontWeight: '400',
        opacity: 0.7,
    },
    emptyText: {
        marginTop: 20,
        fontSize: 16,
        letterSpacing: 1,
    },
});
