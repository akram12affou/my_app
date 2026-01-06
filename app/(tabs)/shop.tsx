import { ProductCard } from '@/components/ui/ProductCard';
import { ScreenLayout } from '@/components/ui/ScreenLayout';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { fetchProducts, PRODUCTS } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const FILTER_CHIPS = ['All', 'Under $10', 'Dresses', 'Tops', 'Bottoms', 'Sale'];

import { getWishlist, toggleWishlist } from '@/api/wishlist';

// ...

import { AUTH_STATE, subscribeToAuth } from '@/data/mockData';
// ...

export default function ShopScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    const [searchQuery, setSearchQuery] = useState('');
    const [selectedFilter, setSelectedFilter] = useState('All');

    const [products, setProducts] = useState<typeof PRODUCTS>([]);
    const [wishlistIds, setWishlistIds] = useState<number[]>([]);
    const [isLoggedIn, setIsLoggedIn] = useState(AUTH_STATE.isLoggedIn);

    useEffect(() => {
        const unsubscribe = subscribeToAuth(() => {
            setIsLoggedIn(AUTH_STATE.isLoggedIn);
            fetchData();
        });
        return unsubscribe;
    }, []);

    const fetchData = async () => {
        // Always fetch products
        const prods = await fetchProducts();
        setProducts(prods);

        // Conditional wishlist fetch
        if (AUTH_STATE.isLoggedIn) {
            const wishData = await getWishlist();
            setWishlistIds(wishData.map(w => w.product_id));
        } else {
            setWishlistIds([]);
        }
    };

    useFocusEffect(
        React.useCallback(() => {
            fetchData();
        }, [isLoggedIn])
    );

    const handleToggleWishlist = async (productId: number) => {
        if (!AUTH_STATE.isLoggedIn) {
            Alert.alert('Login Required', 'Please login to use wishlist.', [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Login', onPress: () => router.push('/(tabs)/me') }
            ]);
            return;
        }

        try {
            await toggleWishlist(productId);
            // Optimistic update
            setWishlistIds(prev => {
                if (prev.includes(productId)) {
                    return prev.filter(id => id !== productId);
                } else {
                    return [...prev, productId];
                }
            });
        } catch (error) {
            console.error('Toggle failed', error);
        }
    };

    // Filter Logic
    const filteredProducts = products.filter(p => {
        const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase());

        let matchesFilter = true;
        if (selectedFilter === 'Under $10') {
            matchesFilter = p.price < 10;
        } else if (selectedFilter === 'Sale') {
            matchesFilter = !!p.isFlashSale;
        } else if (selectedFilter !== 'All') {
            matchesFilter = p.title.includes(selectedFilter) || (selectedFilter === 'Tops' && p.title.includes('Tee')) || (selectedFilter === 'Bottoms' && p.title.includes('Jeans')) || (selectedFilter === 'Bottoms' && p.title.includes('Skirt'));
        }

        return matchesSearch && matchesFilter;
    });

    return (
        <ScreenLayout style={{ paddingHorizontal: 0 }}>
            {/* Header */}
            <View style={[styles.header, { backgroundColor: theme.background, borderBottomColor: theme.border }]}>
                <View style={[styles.searchBar, { backgroundColor: colorScheme === 'dark' ? '#333' : '#f5f5f5' }]}>
                    <IconSymbol name="magnifyingglass" size={18} color={theme.icon} />
                    <TextInput
                        style={[styles.input, { color: theme.text }]}
                        placeholder="Search products..."
                        placeholderTextColor={theme.icon}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                    />
                    {searchQuery.length > 0 && (
                        <TouchableOpacity onPress={() => setSearchQuery('')}>
                            <IconSymbol name="xmark.circle.fill" size={16} color={theme.icon} />
                        </TouchableOpacity>
                    )}
                </View>
            </View>

            {/* Filter Chips - FIXED CONTRAST */}
            <View style={{ paddingVertical: 12 }}>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ paddingHorizontal: 16 }}>
                    {FILTER_CHIPS.map((chip) => (
                        <TouchableOpacity
                            key={chip}
                            style={[
                                styles.chip,
                                selectedFilter === chip
                                    ? { backgroundColor: '#000', borderColor: '#000' } // Active: Black
                                    : { backgroundColor: '#FFF', borderColor: '#E5E5E5' } // Inactive: White
                            ]}
                            onPress={() => setSelectedFilter(chip)}
                        >
                            <Text style={[
                                styles.chipText,
                                selectedFilter === chip
                                    ? { color: '#FFF' } // Active Text: White
                                    : { color: '#000' } // Inactive Text: Black
                            ]}>{chip}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Results */}
            <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
                <View style={styles.resultHeader}>
                    <Text style={[styles.resultCount, { color: theme.text }]}>
                        {filteredProducts.length} Results
                    </Text>
                </View>

                <View style={styles.grid}>
                    {filteredProducts.length > 0 ? (
                        <>
                            <View style={styles.column}>
                                {filteredProducts.filter((_, i) => i % 2 === 0).map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        isWishlisted={wishlistIds.includes(Number(product.id))}
                                        onToggle={() => handleToggleWishlist(Number(product.id))}
                                        onPress={() => router.push(`/details/${product.id}`)}
                                    />
                                ))}
                            </View>
                            <View style={styles.column}>
                                {filteredProducts.filter((_, i) => i % 2 !== 0).map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        isWishlisted={wishlistIds.includes(Number(product.id))}
                                        onToggle={() => handleToggleWishlist(Number(product.id))}
                                        onPress={() => router.push(`/details/${product.id}`)}
                                    />
                                ))}
                            </View>
                        </>
                    ) : (
                        <View style={styles.noResults}>
                            <Text style={{ color: theme.icon }}>No products found.</Text>
                        </View>
                    )}
                </View>
            </ScrollView>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    header: {
        paddingTop: 50,
        paddingBottom: 12,
        paddingHorizontal: 16,
        borderBottomWidth: 1,
    },
    searchBar: {
        height: 40,
        borderRadius: 20,
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        gap: 8,
    },
    input: {
        flex: 1,
        fontSize: 16,
        height: '100%',
    },
    chip: {
        paddingHorizontal: 20,
        paddingVertical: 10,
        borderRadius: 25,
        borderWidth: 1,
        marginRight: 8,
    },
    chipText: {
        fontSize: 14,
        fontWeight: '700',
    },
    resultHeader: {
        paddingHorizontal: 16,
        marginBottom: 12,
    },
    resultCount: {
        fontSize: 14,
        fontWeight: '600',
    },
    grid: {
        flexDirection: 'row',
        paddingHorizontal: 12,
        justifyContent: 'space-between',
    },
    column: {
        width: '48%',
    },
    noResults: {
        width: '100%',
        height: 200,
        alignItems: 'center',
        justifyContent: 'center',
    }
});
