import { ScreenLayout } from '@/components/ui/ScreenLayout';
import { Colors } from '@/constants/theme';
import { fetchDashboardStats, Product } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';

export default function AdminDashboardScreen() {
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];
    const [stats, setStats] = useState<{ total: number, reserved: number, unreserved: number, reservedItems: Product[] } | null>(null);

    useFocusEffect(
        useCallback(() => {
            loadStats();
        }, [])
    );

    const loadStats = async () => {
        const data = await fetchDashboardStats();
        setStats(data);
    };

    if (!stats) {
        return (
            <ScreenLayout style={styles.center}>
                <Text style={{ color: theme.text }}>Loading Stats...</Text>
            </ScreenLayout>
        );
    }

    return (
        <ScreenLayout>
            <View style={styles.container}>
                <Text style={[styles.heading, { color: theme.text }]}>Dashboard</Text>

                <View style={styles.statsContainer}>
                    <View style={[styles.card, { backgroundColor: '#E3F2FD' }]}>
                        <Text style={styles.cardValue}>{stats.reserved}</Text>
                        <Text style={styles.cardLabel}>Reserved</Text>
                    </View>
                    <View style={[styles.card, { backgroundColor: '#FFEBEE' }]}>
                        <Text style={styles.cardValue}>{stats.unreserved}</Text>
                        <Text style={styles.cardLabel}>Unreserved</Text>
                    </View>
                </View>

                <Text style={[styles.subHeading, { color: theme.text }]}>Reserved Items</Text>

                <FlatList
                    data={stats.reservedItems}
                    keyExtractor={item => item.id}
                    renderItem={({ item }) => (
                        <View style={[styles.itemRow, { borderColor: theme.icon }]}>
                            <Image source={{ uri: item.image }} style={styles.thumb} />
                            <View>
                                <Text style={[styles.itemTitle, { color: theme.text }]}>{item.title}</Text>
                                <Text style={{ color: '#666' }}>ID: {item.id}</Text>
                            </View>
                        </View>
                    )}
                />
            </View>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    center: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    container: {
        flex: 1,
        padding: 20,
    },
    heading: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    statsContainer: {
        flexDirection: 'row',
        gap: 15,
        marginBottom: 30,
    },
    card: {
        flex: 1,
        padding: 20,
        borderRadius: 12,
        alignItems: 'center',
    },
    cardValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#333',
    },
    cardLabel: {
        fontSize: 14,
        color: '#666',
        marginTop: 5,
    },
    subHeading: {
        fontSize: 20,
        fontWeight: '600',
        marginBottom: 15,
    },
    itemRow: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
        borderBottomWidth: 1,
        gap: 10
    },
    thumb: {
        width: 50,
        height: 50,
        borderRadius: 4,
        backgroundColor: '#eee'
    },
    itemTitle: {
        fontWeight: '500',
    }
});
