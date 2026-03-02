import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity } from 'react-native';

export default function HomeScreen({ navigation }) {
    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>SIMULATEUR</Text>

            <View style={styles.illustrationContainer}>
                {/* Placeholder for the illustration we will generate or mock */}
                <Text style={styles.illustrationText}>Illustration of Mobile Transfer</Text>
            </View>

            <View style={styles.bottomContainer}>
                <Text style={styles.description}>Moyen Facile d'emprunter de l'argent directement depuis votre compte MOMO</Text>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('PhoneEntry')}
                >
                    <Text style={styles.buttonText}>Commencer</Text>
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingVertical: 50,
        paddingHorizontal: 20,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#FF0000',
        marginTop: 20,
    },
    illustrationContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        marginVertical: 40,
        backgroundColor: '#F5F5F5',
        borderRadius: 20,
    },
    illustrationText: {
        color: '#888',
    },
    bottomContainer: {
        width: '100%',
        alignItems: 'center',
    },
    description: {
        textAlign: 'center',
        fontSize: 14,
        color: '#333',
        marginBottom: 30,
        paddingHorizontal: 10,
    },
    button: {
        backgroundColor: '#E60000',
        width: '100%',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        fontSize: 16,
    },
});
