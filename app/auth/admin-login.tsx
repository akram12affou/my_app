import { Button } from '@/components/ui/Button';
import { ScreenLayout } from '@/components/ui/ScreenLayout';
import { Colors } from '@/constants/theme';
import { login } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AdminLoginScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Please enter both email and password');
            return;
        }

        setLoading(true);
        try {
            const res = await login(email, password, 'admin');
            if (res.success) {
                Alert.alert('Success', 'Admin Access Granted', [
                    { text: 'OK', onPress: () => router.replace('/(tabs)/me') }
                ]);
            } else {
                Alert.alert('Error', res.message || 'Invalid admin credentials');
            }
        } catch (error) {
            Alert.alert('Error', 'Failed to login');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <ScreenLayout style={{ justifyContent: 'center', padding: 20 }}>
            <View style={styles.container}>
                <Text style={[styles.title, { color: theme.text }]}>Admin Portal</Text>
                <Text style={[styles.subtitle, { color: theme.icon }]}>Restricted Access</Text>

                <TextInput
                    style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
                    placeholder="Admin Email or Username"
                    placeholderTextColor="#999"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                />

                <TextInput
                    style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
                    placeholder="Password"
                    placeholderTextColor="#999"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <Button
                    title={loading ? "VERIFYING..." : "ACCESS DASHBOARD"}
                    onPress={handleLogin}
                    style={{ width: '100%', marginTop: 20, backgroundColor: theme.text }}
                    textStyle={{ color: theme.background }}
                />

                <TouchableOpacity onPress={() => router.back()} style={{ marginTop: 20 }}>
                    <Text style={{ textAlign: 'center', color: theme.tint }}>
                        Return to User Login
                    </Text>
                </TouchableOpacity>
            </View>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    container: {
        width: '100%',
        maxWidth: 400,
        alignSelf: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: '900',
        marginBottom: 10,
        textAlign: 'center',
        letterSpacing: 2,
    },
    subtitle: {
        fontSize: 12,
        marginBottom: 30,
        textAlign: 'center',
        letterSpacing: 1,
        textTransform: 'uppercase',
    },
    input: {
        width: '100%',
        height: 50,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
    }
});
