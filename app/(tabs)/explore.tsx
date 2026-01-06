import { Card } from '@/components/ui/Card';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { ScreenLayout } from '@/components/ui/ScreenLayout';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

export default function ExploreScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const categories = [
    { id: '1', name: 'Design', icon: 'paintbrush.fill', count: 12 },
    { id: '2', name: 'Code', icon: 'chevron.left.forwardslash.chevron.right', count: 8 },
    { id: '3', name: 'Marketing', icon: 'megaphone.fill', count: 5 },
    { id: '4', name: 'Analytics', icon: 'chart.bar.fill', count: 15 },
    { id: '5', name: 'Sales', icon: 'banknote.fill', count: 3 },
    { id: '6', name: 'Support', icon: 'bubble.left.and.bubble.right.fill', count: 9 },
  ];

  return (
    <ScreenLayout>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: theme.text }]}>Explore</Text>
        <Text style={[styles.headerSubtitle, { color: theme.icon }]}>Find what you are looking for.</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 100 }}>
        <View style={styles.grid}>
          {categories.map((cat) => (
            <Card key={cat.id} style={styles.gridItem} onPress={() => router.push(`/details/explore-${cat.id}`)}>
              <View style={[styles.iconContainer, { backgroundColor: theme.background }]}>
                {/* @ts-ignore icon name type issue */}
                <IconSymbol name={cat.icon} size={28} color={theme.primary} />
              </View>
              <Text style={[styles.itemTitle, { color: theme.text }]}>{cat.name}</Text>
              <Text style={[styles.itemCount, { color: theme.icon }]}>{cat.count} Items</Text>
            </Card>
          ))}
        </View>

        <Card variant="gradient" style={{ marginTop: 24, padding: 24 }} onPress={() => router.push('/details/premium')}>
          <Text style={{ fontSize: 20, fontWeight: '700', color: '#fff', marginBottom: 8 }}>
            Premium Collection
          </Text>
          <Text style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)' }}>
            Unlock exclusive content and features.
          </Text>
        </Card>
      </ScrollView>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  header: {
    marginVertical: 20,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
  },
  headerSubtitle: {
    fontSize: 16,
    marginTop: 8,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gridItem: {
    width: '48%',
    marginBottom: 8,
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '700',
  },
  itemCount: {
    fontSize: 12,
    marginTop: 4,
  },
});
