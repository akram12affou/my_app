import { Button } from '@/components/ui/Button';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { AUTH_STATE, fetchProducts, Product, PRODUCTS, reserveProduct } from '@/data/mockData';
import { Stack, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, Dimensions, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function DetailsScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    // Data loading
    const [product, setProduct] = useState<Product | null>(null);
    const [reserving, setReserving] = useState(false);

    // Selectors (Visual only for now)
    const [selectedSize, setSelectedSize] = useState('M');
    const [selectedColor, setSelectedColor] = useState('Black');

    useFocusEffect(
        useCallback(() => {
            fetchProducts().then(products => {
                const p = products.find(p => p.id === id);
                setProduct(p ? { ...p } : null);
            });
        }, [id])
    );

    const handleReserve = async () => {
        if (!product) return;
        setReserving(true);
        const result = await reserveProduct(product.id);
        setReserving(false);

        if (result.success) {
            Alert.alert('Reserved', 'Item reserved successfully', [
                {
                    text: 'OK', onPress: () => {
                        // Refresh local state
                        const p = PRODUCTS.find(p => p.id === id);
                        setProduct(p ? { ...p } : null);
                    }
                }
            ]);
        } else {
            Alert.alert('Error', result.message || 'Failed to reserve');
        }
    };

    if (!product) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <Text>Product not found</Text>
            </View>
        );
    }

    const isAdmin = AUTH_STATE.isLoggedIn && AUTH_STATE.user?.is_admin;

    return (
        <View style={{ flex: 1, backgroundColor: '#fff' }}>
            {/* Transparent Header */}
            <Stack.Screen options={{
                headerTransparent: true,
                title: '',
                headerLeft: () => (
                    <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
                        <IconSymbol name="arrow.left" size={20} color="#000" />
                    </TouchableOpacity>
                ),
            }} />

            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
                {/* Image Slider (Mock) */}
                <ScrollView horizontal pagingEnabled showsHorizontalScrollIndicator={false}>
                    {product.images?.map((img, i) => (
                        <Image key={i} source={{ uri: img }} style={styles.image} />
                    ))}
                </ScrollView>

                <View style={styles.content}>
                    <View style={styles.priceRow}>
                        <Text style={styles.price}>${product.price}</Text>
                        <Text style={styles.originalPrice}>${product.originalPrice}</Text>
                        <View style={styles.discountBadge}>
                            <Text style={styles.discountText}>{product.discount}</Text>
                        </View>
                    </View>

                    <Text style={styles.title}>{product.title}</Text>
                    {product.is_reserved && (
                        <Text style={{ color: 'red', fontWeight: 'bold', marginBottom: 10 }}>ALREADY RESERVED</Text>
                    )}

                    <View style={styles.ratingRow}>
                        <View style={{ flexDirection: 'row' }}>
                            {[1, 2, 3, 4, 5].map(s => <IconSymbol key={s} name="star.fill" size={14} color="#FFD700" />)}
                        </View>
                        <Text style={styles.ratingText}>{product.rating} ({product.reviews} Reviews)</Text>
                    </View>

                    <View style={styles.divider} />

                    {/* Color Selector */}
                    <Text style={styles.sectionTitle}>Color: {selectedColor}</Text>
                    <View style={styles.selectorRow}>
                        {['Black', 'White', 'Blue', 'Red'].map(c => (
                            <TouchableOpacity
                                key={c}
                                style={[
                                    styles.colorOption,
                                    { backgroundColor: c.toLowerCase() },
                                    selectedColor === c && styles.selectedColor
                                ]}
                                onPress={() => setSelectedColor(c)}
                            />
                        ))}
                    </View>

                    {/* Size Selector */}
                    <Text style={styles.sectionTitle}>Size: {selectedSize}</Text>
                    <View style={styles.selectorRow}>
                        {['XS', 'S', 'M', 'L', 'XL'].map(s => (
                            <TouchableOpacity
                                key={s}
                                style={[styles.sizeOption, selectedSize === s && styles.selectedSize]}
                                onPress={() => setSelectedSize(s)}
                            >
                                <Text style={[styles.sizeText, selectedSize === s && styles.selectedSizeText]}>{s}</Text>
                            </TouchableOpacity>
                        ))}
                    </View>

                    <View style={styles.divider} />

                    <Text style={[styles.sectionTitle, { marginBottom: 8 }]}>Description</Text>
                    <Text style={styles.desc}>
                        Detailed product styling with premium materials.
                        Refined stitching and Shein-like dense information layout would go here.
                        Fast shipping and free returns available.
                    </Text>
                </View>
            </ScrollView>

            {/* Bottom Bar */}
            <View style={styles.footer}>
                <View style={styles.iconBtn}>
                    <IconSymbol name="heart" size={24} color="#333" />
                    <Text style={styles.iconText}>Save</Text>
                </View>
                {isAdmin ? (
                    <Button
                        title={reserving ? "RESERVING..." : (product.is_reserved ? "RESERVED" : "RESERVE")}
                        onPress={handleReserve}
                        disabled={!!product.is_reserved || reserving}
                        style={{ flex: 1, marginVertical: 0, backgroundColor: product.is_reserved ? '#999' : '#000', borderRadius: 0 }}
                        textStyle={{ textTransform: 'uppercase' }}
                    />
                ) : (
                    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#f0f0f0' }}>
                        <Text style={{ color: '#666', fontSize: 12 }}>Admin Only</Text>
                    </View>
                )}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    backBtn: {
        width: 36,
        height: 36,
        borderRadius: 18,
        backgroundColor: 'rgba(255,255,255,0.8)',
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 10,
        marginRight: 10,
    },
    image: {
        width: width,
        height: 450,
        backgroundColor: '#eee',
    },
    content: {
        padding: 16,
    },
    priceRow: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        marginBottom: 8,
    },
    price: {
        fontSize: 24,
        fontWeight: '800',
        color: '#FF4444',
        marginRight: 8,
    },
    originalPrice: {
        fontSize: 16,
        color: '#999',
        textDecorationLine: 'line-through',
        marginBottom: 4,
    },
    discountBadge: {
        backgroundColor: '#FFECB3',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        marginBottom: 4,
        marginLeft: 8,
    },
    discountText: {
        color: '#FF8F00',
        fontWeight: '700',
        fontSize: 12,
    },
    title: {
        fontSize: 16,
        color: '#333',
        lineHeight: 22,
        marginBottom: 8,
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    ratingText: {
        marginLeft: 8,
        color: '#666',
    },
    divider: {
        height: 8,
        backgroundColor: '#f5f5f5',
        marginHorizontal: -16,
        marginVertical: 16,
    },
    sectionTitle: {
        fontSize: 14,
        fontWeight: '700',
        marginBottom: 12,
        color: '#333',
    },
    selectorRow: {
        flexDirection: 'row',
        gap: 12,
        marginBottom: 8,
    },
    colorOption: {
        width: 36,
        height: 36,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: '#eee',
    },
    selectedColor: {
        borderWidth: 2,
        borderColor: '#000',
        transform: [{ scale: 1.1 }]
    },
    sizeOption: {
        minWidth: 40,
        height: 32,
        borderRadius: 16,
        borderWidth: 1,
        borderColor: '#ddd',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 12,
    },
    selectedSize: {
        borderColor: '#000',
        backgroundColor: '#000',
    },
    sizeText: {
        fontSize: 13,
    },
    selectedSizeText: {
        color: '#fff',
        fontWeight: '700',
    },
    desc: {
        fontSize: 14,
        lineHeight: 22,
        color: '#666',
    },
    footer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: '#fff',
        flexDirection: 'row',
        paddingBottom: 30, // Safe area ish
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    iconBtn: {
        width: 80,
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: 8,
    },
    iconText: {
        fontSize: 10,
        marginTop: 4,
    }
});
