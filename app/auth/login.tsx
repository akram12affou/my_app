import { Button } from '@/components/ui/Button';
import { ScreenLayout } from '@/components/ui/ScreenLayout';
import { Colors } from '@/constants/theme';
import { login } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function LoginScreen() {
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
            const res = await login(email, password, 'user');
            if (res.success) {
                Alert.alert('Success', 'Logged in successfully', [
                    { text: 'OK', onPress: () => router.replace('/(tabs)/me') }
                ]);
            } else {
                Alert.alert('Error', res.message || 'Invalid credentials');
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
                <Text style={[styles.title, { color: theme.text }]}>Member Login</Text>

                <TextInput
                    style={[styles.input, { color: theme.text, borderColor: theme.icon }]}
                    placeholder="Email"
                    placeholderTextColor="#999"
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                    keyboardType="email-address"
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
                    title={loading ? "LOGGING IN..." : "LOGIN"}
                    onPress={handleLogin}
                    style={{ width: '100%', marginTop: 20, backgroundColor: theme.tint }}
                    textStyle={{ color: theme.background }}
                />

                <Text
                    style={[styles.link, { color: theme.icon, marginTop: 20, textAlign: 'center', textDecorationLine: 'underline' }]}
                    onPress={() => router.push('/auth/register')}
                >
                    Create an account
                </Text>

                <TouchableOpacity onPress={() => router.push('/auth/admin-login' as any)} style={{ marginTop: 20 }}>
                    <Text style={{ textAlign: 'center', fontSize: 12, color: theme.icon, opacity: 0.5 }}>
                        Admin Portal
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
        fontWeight: 'bold',
        marginBottom: 30,
        textAlign: 'center',
    },
    input: {
        width: '100%',
        height: 50,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
    },
    link: {
        fontSize: 14,
    }
});
