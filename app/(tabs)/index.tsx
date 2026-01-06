import { IconSymbol } from '@/components/ui/icon-symbol';
import { ProductCard } from '@/components/ui/ProductCard';
import { Colors } from '@/constants/theme';
import { PRODUCTS, fetchProducts } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFocusEffect, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const insets = useSafeAreaInsets();

  // State for products
  const [products, setProducts] = React.useState<typeof PRODUCTS>([]);

  useFocusEffect(
    React.useCallback(() => {
      fetchProducts().then(setProducts);
    }, [])
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      {/* Brand Header */}
      <View style={[styles.header, { paddingTop: insets.top + 10, backgroundColor: theme.background }]}>
        <Text style={[styles.brandLogo, { color: theme.text }]}>RESERVING</Text>
        <View style={styles.headerIcons}>
          <IconSymbol name="bell" size={24} color={theme.icon} />
          <IconSymbol name="bag" size={24} color={theme.icon} />
        </View>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>

        {/* Masonry Grid */}
        <View style={styles.gridContainer}>
          <View style={styles.column}>
            {products.filter((_, i) => i % 2 === 0).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onPress={() => router.push(`/details/${product.id}`)}
              />
            ))}
          </View>
          <View style={styles.column}>
            {products.filter((_, i) => i % 2 !== 0).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onPress={() => router.push(`/details/${product.id}`)}
              />
            ))}
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingBottom: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    zIndex: 10,
  },
  brandLogo: {
    fontSize: 28,
    fontWeight: '900',
    letterSpacing: 4,
    fontFamily: 'serif',
  },
  headerIcons: {
    flexDirection: 'row',
    gap: 16,
  },
  bannerContainer: {
    margin: 0,
    marginBottom: 24,
    height: 300,
    position: 'relative',
  },
  banner: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bannerTitle: {
    color: '#fff',
    fontSize: 42,
    fontWeight: '800',
    letterSpacing: 2,
  },
  bannerSubtitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '300',
    marginBottom: 20,
    letterSpacing: 6,
  },
  shopNowBtn: {
    borderWidth: 1,
    borderColor: '#fff',
    paddingHorizontal: 30,
    paddingVertical: 12,
  },
  shopNowText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 2,
  },
  gridContainer: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
  },
  column: {
    width: '48%',
  }
});
