import { Button } from '@/components/ui/Button';
import { ScreenLayout } from '@/components/ui/ScreenLayout';
import { Colors } from '@/constants/theme';
import { register } from '@/data/mockData';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';

export default function RegisterScreen() {
    const router = useRouter();
    const colorScheme = useColorScheme() ?? 'light';
    const theme = Colors[colorScheme];

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async () => {
        if (!name || !email || !password) {
            Alert.alert('Error', 'Please fill all fields');
            return;
        }

        setLoading(true);
        const res = await register(name, email, password);
        setLoading(false);

        if (res.success) {
            Alert.alert('Success', 'Account created!', [
                { text: 'OK', onPress: () => router.replace('/(tabs)/me') }
            ]);
        } else {
            Alert.alert('Error', res.message || 'Registration failed');
        }
    };

    return (
        <ScreenLayout style={{ paddingHorizontal: 0 }}>
            <View style={[styles.container, { backgroundColor: theme.background }]}>
                <Text style={[styles.title, { color: theme.text }]}>CREATE ACCOUNT</Text>

                <TextInput
                    style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: colorScheme === 'dark' ? '#333' : '#f9f9f9' }]}
                    placeholder="Full Name"
                    placeholderTextColor={theme.icon}
                    value={name}
                    onChangeText={setName}
                />

                <TextInput
                    style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: colorScheme === 'dark' ? '#333' : '#f9f9f9' }]}
                    placeholder="Email"
                    placeholderTextColor={theme.icon}
                    value={email}
                    onChangeText={setEmail}
                    autoCapitalize="none"
                />

                <TextInput
                    style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: colorScheme === 'dark' ? '#333' : '#f9f9f9' }]}
                    placeholder="Password"
                    placeholderTextColor={theme.icon}
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <Button
                    title={loading ? "CREATING..." : "SIGN UP"}
                    onPress={handleRegister}
                    style={{ marginTop: 20 }}
                />

                <Text
                    style={[styles.link, { color: theme.icon }]}
                    onPress={() => router.back()}
                >
                    Already have an account? Login
                </Text>
            </View>
        </ScreenLayout>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 40,
        justifyContent: 'center',
    },
    title: {
        fontSize: 24,
        fontWeight: '900',
        letterSpacing: 2,
        marginBottom: 40,
        textAlign: 'center',
    },
    input: {
        height: 50,
        borderWidth: 1,
        borderRadius: 8,
        paddingHorizontal: 15,
        marginBottom: 15,
        fontSize: 16,
    },
    link: {
        marginTop: 20,
        textAlign: 'center',
        textDecorationLine: 'underline',
    }
});
