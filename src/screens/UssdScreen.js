import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, ActivityIndicator, Alert } from 'react-native';
import axios from 'axios';
import Header from '../components/Header';
import CustomKeypad from '../components/CustomKeypad';

// Set this to your local IP address if testing on Android emulator, e.g., 'http://10.0.2.2:18001'
// Or use 'http://localhost:18001' for web/iOS simulator
//const API_URL = 'http://192.168.10.9:20001/api/v2/FS/ussd/campost';
const API_URL = 'https://luther-blithesome-fatefully.ngrok-free.dev/api/v2/FS/ussd/campost';

export default function UssdScreen({ route, navigation }) {
    const { phoneNumber } = route.params || {};

    const [sessionId] = useState(`${phoneNumber}:${Math.random().toString(36).substring(2, 10)}`);
    const [ussdMessage, setUssdMessage] = useState('');
    const [inputMessage, setInputMessage] = useState('');
    const [command, setCommand] = useState('1'); // 1 = input allowed
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Initial request when screen loads
        sendUssdRequest('');
    }, []);

    const sendUssdRequest = async (messageToSend) => {
    setLoading(true);
    try {
        // S'assurer que le numéro commence par "237"
        let formattedPhoneNumber = phoneNumber.startsWith("237")
            ? phoneNumber
            : "237" + phoneNumber;

        console.log("Sending USSD Request 1:", API_URL, { formattedPhoneNumber, sessionId, messageToSend });

        const payload = {
            msisdn: formattedPhoneNumber,
            sessionid: sessionId,
            message: messageToSend,
            provider: "MTN"
        };
        console.log("Sending USSD Request 1 1:", API_URL, payload);

        const response = await axios.post(API_URL, payload, {
            headers: {
                'Content-Type': 'application/json',
                'ngrok-skip-browser-warning': '1',
                'User-Agent': 'ReactNativeApp',
            }
        });
        console.log("Sending USSD Request 2:", API_URL, payload, "Response:", response.data);

        const { message, command: receivedCommand } = response.data;
        setUssdMessage(message || '');
        setCommand(receivedCommand || '0');
        setInputMessage(''); // Clear input after sending

        console.log("Sending USSD Request 3:", API_URL, { formattedPhoneNumber, sessionId, messageToSend });
    } catch (error) {
        console.error("USSD Error:", error);
        Alert.alert("Erreur", "Impossible de contacter le simulateur USSD.");
    } finally {
        setLoading(false);
    }
};

    const handleKeyPress = (val) => {
        setInputMessage((prev) => prev + val);
    };

    const handleDelete = () => {
        setInputMessage((prev) => prev.slice(0, -1));
    };

    const handleEnvoyer = () => {
        if (command === '1' && !inputMessage) return; // Prevent empty send on input menus
        sendUssdRequest(inputMessage);
    };

    const handleAnnuler = () => {
        navigation.navigate('Home');
    };

    const showInput = command === '1';

    return (
        <SafeAreaView style={styles.container}>
            <Header title="USSD" onBack={() => navigation.goBack()} />

            <View style={styles.content}>
                <View style={styles.card}>
                    <Text style={styles.label}>Entrez les valeurs comme dans USSD</Text>

                    {loading ? (
                        <ActivityIndicator size="large" color="#E60000" style={styles.loader} />
                    ) : (
                        <Text style={styles.ussdText}>
                            {ussdMessage ? ussdMessage.replace(/\\n/g, '\n').replace(/~/g, '\n') : "Chargement..."}
                        </Text>
                    )}

                    {showInput && (
                        <View style={styles.inputContainer}>
                            <TextInput
                                style={styles.input}
                                value={inputMessage}
                                editable={false}
                                placeholder="xxx"
                                placeholderTextColor="#A0A0A0"
                            />
                        </View>
                    )}

                    <View style={styles.buttonRow}>
                        {showInput && (
                            <TouchableOpacity style={styles.btnAnnuler} onPress={handleAnnuler}>
                                <Text style={styles.btnAnnulerText}>Annuler</Text>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity
                            style={[styles.btnEnvoyer, !showInput && styles.btnEnvoyerFull]}
                            onPress={handleEnvoyer}
                            disabled={loading}
                        >
                            <Text style={styles.btnEnvoyerText}>Envoyer</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            {showInput && <CustomKeypad onKeyPress={handleKeyPress} onDelete={handleDelete} />}
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    content: {
        flex: 1,
        paddingHorizontal: 20,
        marginTop: 20,
    },
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 15,
        padding: 20,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 5,
        elevation: 3,
    },
    label: {
        fontSize: 12,
        color: '#888',
        marginBottom: 20,
    },
    loader: {
        marginVertical: 20,
    },
    ussdText: {
        fontSize: 15,
        color: '#333',
        marginBottom: 20,
        lineHeight: 22,
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#E0E0E0',
        borderRadius: 10,
        paddingHorizontal: 15,
        height: 50,
        marginBottom: 30,
    },
    input: {
        flex: 1,
        fontSize: 16,
        color: '#333',
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    btnAnnuler: {
        flex: 1,
        backgroundColor: '#888',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginRight: 10,
    },
    btnAnnulerText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
    btnEnvoyer: {
        flex: 1,
        backgroundColor: '#E60000',
        paddingVertical: 12,
        borderRadius: 8,
        alignItems: 'center',
        marginLeft: 10,
    },
    btnEnvoyerFull: {
        marginLeft: 0,
    },
    btnEnvoyerText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
});
