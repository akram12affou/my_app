import { Colors } from '@/constants/theme';
import { Product } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';
import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { IconSymbol } from './icon-symbol';

interface CartItemProps {
    item: { product: Product; quantity: number, size: string, color: string };
    onRemove: () => void;
    onIncrement: () => void;
    onDecrement: () => void;
}

export function CartItem({ item, QT, onRemove, onIncrement, onDecrement }: any) {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    return (
        <View style={[styles.container, { backgroundColor: '#1A1A1A', borderColor: '#333' }]}>
            <Image source={{ uri: item.product.image }} style={styles.image} />

            <View style={styles.details}>
                <View style={styles.row}>
                    <Text style={[styles.title, { color: '#FFF' }]} numberOfLines={1}>{item.product.title}</Text>
                    <TouchableOpacity onPress={onRemove} style={styles.deleteBtn}>
                        <IconSymbol name="trash" size={20} color="#FF4444" />
                    </TouchableOpacity>
                </View>

                <Text style={[styles.variant, { color: '#999' }]}>{item.size} / {item.color}</Text>

                <View style={styles.footer}>
                    <Text style={[styles.price, { color: '#FFF' }]}>${item.product.price.toFixed(2)}</Text>

                    <View style={styles.quantityControl}>
                        {/* Quantity removed as per request */}
                    </View>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
        borderWidth: 1,
    },
    image: {
        width: 80,
        height: 100,
        borderRadius: 4,
        backgroundColor: '#eee',
    },
    details: {
        flex: 1,
        marginLeft: 12,
        justifyContent: 'space-between',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    title: {
        fontSize: 14,
        fontWeight: '600',
        flex: 1,
        marginRight: 8,
    },
    deleteBtn: {
        padding: 4,
    },
    variant: {
        fontSize: 12,
        marginTop: 4,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    price: {
        fontSize: 16,
        fontWeight: '700',
    },
    quantityControl: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    qBtn: {
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    quantity: {
        fontSize: 14,
        fontWeight: '600',
    }
});
