import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useSendVerificationCodeMutation } from '../../services/api/loginApi'; // adjust path as needed

const Login = () => {
    const [phone, setPhone] = useState('');
    const [countryCode, setCountryCode] = useState('+1');
    const [sendCode, { isLoading, error, data }] = useSendVerificationCodeMutation();

    const handleContinue = async () => {
        if (phone.replace(/ /g, '').length !== 10) return; // Add error display as needed
        await sendCode({ phone: countryCode + phone.replace(/ /g, '') });
        // On success, navigate or show message
    };

    return (
        <View style={styles.container}>
            <Text style={styles.header}>My mobile</Text>
            <Text style={styles.subtitle}>
                Please enter your valid phone number. We will send you a 4-digit code to verify your account.
            </Text>
            <View style={styles.inputRow}>
                <View style={styles.flagContainer}>
                    <Text style={styles.flag}>🇺🇸</Text>
                    <Text style={styles.code}>({countryCode})</Text>
                </View>
                <TextInput
                    style={styles.input}
                    keyboardType="phone-pad"
                    placeholder="331 623 8413"
                    value={phone}
                    onChangeText={setPhone}
                    maxLength={12}
                />
            </View>
            <TouchableOpacity
                style={styles.button}
                onPress={handleContinue}
                disabled={isLoading}
            >
                <Text style={styles.buttonText}>Continue</Text>
            </TouchableOpacity>
            {error && <Text style={styles.errorText}>Error sending code. Please try again.</Text>}
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
    header: { fontSize: 28, fontWeight: 'bold', marginBottom: 10, alignSelf: 'flex-start', marginLeft: '10%' },
    subtitle: { fontSize: 14, color: '#555', marginBottom: 30, textAlign: 'left', marginLeft: '10%', marginRight: '10%' },
    inputRow: {
        flexDirection: 'row',
        backgroundColor: '#fafafa',
        padding: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: '#ececec',
        alignItems: 'center',
        width: '80%',
        marginBottom: 32,
    },
    flagContainer: { flexDirection: 'row', alignItems: 'center', marginRight: 12 },
    flag: { fontSize: 22, marginRight: 3 },
    code: { fontSize: 15, color: '#333' },
    input: { flex: 1, fontSize: 17, color: '#222', paddingHorizontal: 0 },
    button: {
        width: '80%',
        backgroundColor: '#f75a74',
        borderRadius: 12,
        paddingVertical: 15,
        alignItems: 'center',
        marginTop: 12,
    },
    buttonText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
    errorText: { color: 'red', marginTop: 12 }
});

export default Login;
