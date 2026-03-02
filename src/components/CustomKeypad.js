import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const Key = ({ label, onPress, isSpecial }) => (
    <TouchableOpacity
        style={[styles.key, isSpecial && styles.specialKey]}
        onPress={() => onPress(label)}
        activeOpacity={0.7}
    >
        <Text style={[styles.keyText, isSpecial && styles.specialKeyText]}>
            {label}
        </Text>
    </TouchableOpacity>
);

export default function CustomKeypad({ onKeyPress, onDelete }) {
    const handlePress = (val) => {
        if (val === 'DEL') {
            onDelete();
        } else {
            onKeyPress(val);
        }
    };

    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <Key label="1" onPress={handlePress} />
                <Key label="2" onPress={handlePress} />
                <Key label="3" onPress={handlePress} />
            </View>
            <View style={styles.row}>
                <Key label="4" onPress={handlePress} />
                <Key label="5" onPress={handlePress} />
                <Key label="6" onPress={handlePress} />
            </View>
            <View style={styles.row}>
                <Key label="7" onPress={handlePress} />
                <Key label="8" onPress={handlePress} />
                <Key label="9" onPress={handlePress} />
            </View>
            <View style={styles.row}>
                <Key label="." onPress={handlePress} isSpecial />
                <Key label="0" onPress={handlePress} />
                <Key label="DEL" onPress={handlePress} isSpecial />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#D1D5DB', // Light gray similar to iOS
        paddingBottom: 20,
        paddingTop: 10,
        width: '100%',
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-evenly',
        marginBottom: 10,
    },
    key: {
        width: '30%',
        height: 50,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
        elevation: 2,
    },
    specialKey: {
        backgroundColor: 'transparent',
        shadowColor: 'transparent',
        elevation: 0,
    },
    keyText: {
        fontSize: 24,
        color: '#000',
    },
    specialKeyText: {
        fontSize: 20,
    },
});
