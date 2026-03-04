import React from 'react';
import { StyleSheet, ScrollView, SafeAreaView, Text } from 'react-native';
import FeedingForm from '../components/FeedingForm';

export default function FeedingScreen() {
    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.header}>Besleme Takibi</Text>
                <FeedingForm />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#F5F7F4',
    },
    container: {
        padding: 16,
    },
    header: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#2E2E2E',
        marginBottom: 24,
        marginTop: 16,
    },
});
