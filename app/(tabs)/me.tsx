import { Button } from '@/components/ui/Button';
import { ScreenLayout } from '@/components/ui/ScreenLayout';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { AUTH_STATE, logout } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function MeScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];
    const [isLoggedIn, setIsLoggedIn] = useState(AUTH_STATE.isLoggedIn);

    useFocusEffect(
        React.useCallback(() => {
            setIsLoggedIn(AUTH_STATE.isLoggedIn);
        }, [])
    );

    const handleLogout = () => {
        logout();
        setIsLoggedIn(false);
    };

    if (!isLoggedIn) {
        // Centered Creative Guest View
        return (
            <ScreenLayout style={{ paddingHorizontal: 0 }}>
                <View style={[styles.centerContainer, { backgroundColor: theme.background }]}>
                    <View style={styles.circle}>
                        <IconSymbol name="person" size={50} color="#000" />
                    </View>
                    <Text style={[styles.guestTitle, { color: theme.text }]}>NOT SIGNED IN</Text>
                    <Text style={[styles.guestSubtitle, { color: theme.icon }]}>Join the club for exclusive access.</Text>

                    <Button
                        title="AUTHENTICATE"
                        onPress={() => router.push('/auth/login')}
                        style={{ width: 200, marginTop: 40, borderRadius: 0, backgroundColor: theme.text }}
                        textStyle={{ letterSpacing: 2, color: theme.background }}
                    />
                </View>
            </ScreenLayout>
        );
    }

    return (
        <ScreenLayout style={{ paddingHorizontal: 0 }}>
            {/* Minimalist Profile Header */}
            <View style={[styles.header, { backgroundColor: theme.background }]}>
                <Image source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200' }} style={styles.avatar} />
                <Text style={[styles.name, { color: theme.text }]}>{AUTH_STATE.user?.username?.toUpperCase() || 'USER'}</Text>
                <Text style={[styles.email, { color: theme.icon }]}>MEMBER</Text>
            </View>

            <ScrollView style={{ flex: 1, backgroundColor: theme.background }}>
                <View style={styles.menuContainer}>
                    {[
                        { icon: 'bag', label: 'MY ORDERS' },
                        { icon: 'heart', label: 'WISHLIST', action: () => router.push('/wishlist') },
                        { icon: 'map', label: 'ADDRESSES' },
                        { icon: 'gear', label: 'SETTINGS', action: () => Alert.alert('Settings', 'Settings panel coming soon.') }
                    ].map((item, i) => (
                        <TouchableOpacity key={i} style={styles.menuItem} onPress={item.action}>
                            <Text style={[styles.menuText, { color: theme.text }]}>{item.label}</Text>
                            <IconSymbol name="arrow.right" size={20} color={theme.text} />
                        </TouchableOpacity>
                    ))}

                    <TouchableOpacity style={[styles.menuItem, { marginTop: 40 }]} onPress={handleLogout}>
                        <Text style={[styles.menuText, { color: theme.text, opacity: 0.5 }]}>LOG OUT</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    centerContainer: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
    },
    circle: {
        width: 100,
        height: 100,
        borderRadius: 50,
        borderWidth: 1,
        borderColor: '#000',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 30,
    },
    guestTitle: {
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: 4,
        marginBottom: 10,
    },
    guestSubtitle: {
        fontSize: 12,
        letterSpacing: 1,
        textAlign: 'center',
    },
    header: {
        alignItems: 'center',
        paddingVertical: 50,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50, // Circle
        marginBottom: 20,
    },
    name: {
        fontSize: 18,
        fontWeight: '800',
        letterSpacing: 3,
    },
    email: {
        fontSize: 10,
        letterSpacing: 2,
        marginTop: 5,
    },
    menuContainer: {
        paddingHorizontal: 40,
    },
    menuItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    menuText: {
        fontSize: 14,
        fontWeight: '600',
        letterSpacing: 2,
    },
});
