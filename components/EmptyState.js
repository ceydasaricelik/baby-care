import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function EmptyState({ onAction }) {
    return (
        <View style={styles.container}>
            <Text style={styles.icon}>🌿</Text>
            <Text style={styles.text}>Henüz kayıt yok 🌿</Text>
            <TouchableOpacity style={styles.button} onPress={onAction}>
                <Text style={styles.buttonText}>Yeni Kayıt Ekle</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 16,
        borderRadius: 16,
        backgroundColor: '#E8EFEA',
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    icon: {
        fontSize: 48,
        marginBottom: 8,
    },
    text: {
        fontSize: 16,
        color: '#2E2E2E',
        marginBottom: 16,
        fontWeight: '500',
    },
    button: {
        backgroundColor: '#6E9277',
        paddingVertical: 12,
        paddingHorizontal: 24,
        borderRadius: 16,
    },
    buttonText: {
        color: '#FFF',
        fontWeight: '600',
        fontSize: 14,
    },
});
