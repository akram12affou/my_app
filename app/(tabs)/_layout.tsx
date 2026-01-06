import { Tabs } from 'expo-router';
import React from 'react';
import { Platform } from 'react-native';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { AUTH_STATE, subscribeToAuth } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useEffect, useState } from 'react';

export default function TabLayout() {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  const [isAdmin, setIsAdmin] = useState(AUTH_STATE.isLoggedIn && !!AUTH_STATE.user?.is_admin);

  useEffect(() => {
    return subscribeToAuth(() => {
      setIsAdmin(AUTH_STATE.isLoggedIn && !!AUTH_STATE.user?.is_admin);
    });
  }, []);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#000', // Solid Black
        tabBarInactiveTintColor: '#999', // Classic Gray
        headerShown: false,
        tabBarButton: HapticTab,
        tabBarStyle: Platform.select({
          ios: {
            backgroundColor: '#FAFAFA', // Slight off-white for distinction
            borderTopWidth: 1,
            borderTopColor: '#E5E5E5',
            height: 85,
            paddingBottom: 25,
          },
          default: {
            backgroundColor: '#FAFAFA',
            height: 60,
            paddingBottom: 10,
          }
        }),
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <IconSymbol size={24} name="house.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="shop"
        options={{
          title: 'Shop',
          tabBarIcon: ({ color }) => <IconSymbol size={24} name="square.grid.2x2.fill" color={color} />,
        }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Reserve',
          tabBarIcon: ({ color }) => <IconSymbol size={24} name="cart.fill" color={color} />,
          href: isAdmin ? '/cart' : null,
        }}
      />
      <Tabs.Screen
        name="me"
        options={{
          title: 'Me',
          tabBarIcon: ({ color }) => <IconSymbol size={24} name="person.fill" color={color} />,
        }}
      />
      <Tabs.Screen name="explore" options={{ href: null }} />
    </Tabs>
  );
}
