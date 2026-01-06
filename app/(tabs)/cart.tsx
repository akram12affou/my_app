import { Button } from '@/components/ui/Button';
import { CartItem } from '@/components/ui/CartItem';
import { ScreenLayout } from '@/components/ui/ScreenLayout';
import { Colors } from '@/constants/theme';
import { getCartTotal, getReservedItems, Product, removeFromCart } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';

export default function CartScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors.dark;

    const [reservedItems, setReservedItems] = useState<Product[]>([]);

    useFocusEffect(
        React.useCallback(() => {
            setReservedItems(getReservedItems());
        }, [])
    );

    const handleRemove = (index: number) => {
        Alert.alert('Cancel Reservation', 'Are you sure?', [
            { text: 'No', style: 'cancel' },
            {
                text: 'Yes, Cancel',
                style: 'destructive',
                onPress: () => {
                    removeFromCart(index);
                    setReservedItems(getReservedItems());
                }
            }
        ]);
    };

    const handleCheckout = () => {
        Alert.alert('Confirmed', `You have ${reservedItems.length} reserved item(s). Total value: $${getCartTotal()}`);
    };

    return (
        <ScreenLayout style={{ backgroundColor: '#000', paddingHorizontal: 0 }}>
            <View style={styles.header}>
                <Text style={[styles.title, { color: '#FFF' }]}>RESERVATIONS</Text>
                <Text style={{ color: '#999' }}>{reservedItems.length} ITEMS</Text>
            </View>

            <ScrollView contentContainerStyle={{ padding: 16 }}>
                {reservedItems.length > 0 ? (
                    reservedItems.map((item, index) => (
                        <CartItem
                            key={`${item.id}-${index}`}
                            item={{ product: item, quantity: 1, size: 'M', color: 'Custom' }} // Adapting to CartItem props
                            onRemove={() => handleRemove(index)}
                            // No-op for increment/decrement as quantity logic is removed
                            onIncrement={() => { }}
                            onDecrement={() => { }}
                        />
                    ))
                ) : (
                    <View style={styles.emptyContainer}>
                        <Text style={{ color: '#666', fontSize: 18 }}>No reserved items.</Text>
                        <Button
                            title="START BROWSING"
                            style={{ marginTop: 20, width: 200, backgroundColor: '#FFF' }}
                            textStyle={{ color: '#000' }}
                            onPress={() => router.push('/')}
                        />
                    </View>
                )}
            </ScrollView>

            {reservedItems.length > 0 && (
                <View style={styles.footer}>
                    <View style={styles.totalRow}>
                        <Text style={{ color: '#999', fontSize: 14 }}>TOTAL VALUE</Text>
                        <Text style={{ color: '#FFF', fontSize: 20, fontWeight: '700' }}>${getCartTotal()}</Text>
                    </View>
                    <Button
                        title="CONFIRM"
                        onPress={handleCheckout}
                        style={{ width: '100%', backgroundColor: '#FFF' }}
                        textStyle={{ color: '#000', letterSpacing: 2 }}
                    />
                </View>
            )}
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingTop: 60,
        paddingBottom: 20,
        paddingHorizontal: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
    },
    title: {
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: 2,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    footer: {
        padding: 20,
        backgroundColor: '#111',
        borderTopWidth: 1,
        borderTopColor: '#222',
    },
    totalRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    }
});
