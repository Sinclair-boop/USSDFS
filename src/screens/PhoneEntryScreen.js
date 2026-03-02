import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput } from 'react-native';
import Header from '../components/Header';
import CustomKeypad from '../components/CustomKeypad';

export default function PhoneEntryScreen({ navigation }) {
    const [phoneNumber, setPhoneNumber] = useState('');

    const handleKeyPress = (val) => {
        setPhoneNumber((prev) => prev + val);
    };

    const handleDelete = () => {
        setPhoneNumber((prev) => prev.slice(0, -1));
    };

    const handleEnvoyer = () => {
        if (phoneNumber.length > 0) {
            navigation.navigate('UssdScreen', { phoneNumber });
        }
    };

    const handleAnnuler = () => {
        navigation.goBack();
    };

    return (
        <SafeAreaView style={styles.container}>
            <Header title="Telephone" onBack={() => navigation.goBack()} />

            <View style={styles.content}>
                <View style={styles.card}>
                    <Text style={styles.label}>Entrez votre numéro de téléphone</Text>
                    <Text style={styles.description}>
                        C'est avec ce numéro de téléphone que nous devons simuler l'environnement du service USSD caché derrière.
                    </Text>

                    <View style={styles.inputContainer}>
                        <Text style={styles.prefix}>(+237) </Text>
                        <TextInput
                            style={styles.input}
                            value={phoneNumber}
                            editable={false}
                            placeholder="0398829xxx"
                            placeholderTextColor="#A0A0A0"
                        />
                    </View>

                    <View style={styles.buttonRow}>
                        <TouchableOpacity style={styles.btnAnnuler} onPress={handleAnnuler}>
                            <Text style={styles.btnAnnulerText}>Annuler</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.btnEnvoyer} onPress={handleEnvoyer}>
                            <Text style={styles.btnEnvoyerText}>Envoyer</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>

            <CustomKeypad onKeyPress={handleKeyPress} onDelete={handleDelete} />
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
        marginBottom: 10,
    },
    description: {
        fontSize: 14,
        color: '#333',
        marginBottom: 20,
        lineHeight: 20,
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
    prefix: {
        fontSize: 16,
        color: '#333',
        fontWeight: '500',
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
    btnEnvoyerText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
});
