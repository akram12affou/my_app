import { IconSymbol } from '@/components/ui/icon-symbol';
import { Product } from '@/data/mockData';
import React from 'react';
import { Dimensions, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = width / 2 - 16;

interface ProductCardProps {
    product: Product;
    onPress: () => void;
    isWishlisted?: boolean;
    onToggle?: () => void;
}

export function ProductCard({ product, onPress, isWishlisted, onToggle }: ProductCardProps) {
    return (
        <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
            <View style={styles.imageContainer}>
                <Image source={{ uri: product.image }} style={[styles.image, product.is_reserved && { opacity: 0.6 }]} resizeMode="cover" />
                {product.is_reserved && (
                    <View style={styles.reservedOverlay}>
                        <Text style={styles.reservedText}>RESERVED</Text>
                    </View>
                )}
                {!product.is_reserved && (
                    <View style={styles.discountBadge}>
                        <Text style={styles.discountText}>{product.discount}</Text>
                    </View>
                )}
                {!product.is_reserved && product.isFlashSale && (
                    <View style={styles.flashBadge}>
                        <IconSymbol name="bolt.fill" size={12} color="#fff" />
                    </View>
                )}
                {onToggle && (
                    <TouchableOpacity onPress={onToggle} style={styles.heartButton}>
                        <IconSymbol
                            name={isWishlisted ? "heart.fill" : "heart"}
                            size={20}
                            color={isWishlisted ? "#FF3B30" : "#000"}
                        />
                    </TouchableOpacity>
                )}
            </View>
            <View style={styles.details}>
                <Text style={styles.priceContainer}>
                    <Text style={styles.price}>${product.price}</Text>
                    <Text style={styles.originalPrice}>${product.originalPrice}</Text>
                </Text>
                <Text numberOfLines={2} style={styles.title}>{product.title}</Text>
                <View style={styles.ratingRow}>
                    <IconSymbol name="star.fill" size={12} color="#FFD700" />
                    <Text style={styles.rating}>{product.rating}</Text>
                    <Text style={styles.reviews}>({product.reviews})</Text>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        width: COLUMN_WIDTH,
        backgroundColor: '#fff',
        marginBottom: 16,
        borderRadius: 4,
        overflow: 'hidden',
    },
    imageContainer: {
        height: 220,
        position: 'relative',
    },
    image: {
        width: '100%',
        height: '100%',
    },
    discountBadge: {
        position: 'absolute',
        top: 8,
        left: 0,
        backgroundColor: '#FF4444',
        paddingHorizontal: 6,
        paddingVertical: 4,
        borderTopRightRadius: 4,
        borderBottomRightRadius: 4,
    },
    discountText: {
        color: '#fff',
        fontSize: 12,
        fontWeight: '700',
    },
    flashBadge: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: '#000',
        width: 24,
        height: 24,
        borderRadius: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
    details: {
        padding: 8,
    },
    priceContainer: {
        flexDirection: 'row',
        alignItems: 'baseline',
        marginBottom: 4,
    },
    price: {
        fontSize: 16,
        fontWeight: '700',
        color: '#FF4444',
        marginRight: 6,
    },
    originalPrice: {
        fontSize: 12,
        color: '#999',
        textDecorationLine: 'line-through',
    },
    title: {
        fontSize: 12,
        color: '#333',
        marginBottom: 6,
        height: 32, // Fix height for 2 lines
    },
    ratingRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    rating: {
        fontSize: 11,
        fontWeight: '600',
        color: '#333',
        marginLeft: 4,
    },
    reviews: {
        fontSize: 10,
        color: '#999',
        marginLeft: 2,
        flex: 1,
    },
    addButton: {
        width: 24,
        height: 24,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#ddd',
        alignItems: 'center',
        justifyContent: 'center',
    },
    reservedOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0,0,0,0.6)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    reservedText: {
        color: '#FFF',
        fontWeight: '900',
        fontSize: 14,
        letterSpacing: 2,
        transform: [{ rotate: '-15deg' }]
    },
    heartButton: {
        position: 'absolute',
        top: 8,
        right: 8,
        backgroundColor: 'rgba(255,255,255,0.7)',
        width: 28,
        height: 28,
        borderRadius: 14,
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10,
    }
});
