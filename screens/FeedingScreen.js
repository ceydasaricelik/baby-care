import React from 'react';
import { StyleSheet, ScrollView, SafeAreaView, Text, Image } from 'react-native';
import FeedingForm from '../components/FeedingForm';

export default function FeedingScreen() {
    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.header}>Beslenme Takibi</Text>
                <Image
                    source={{ uri: 'https://picsum.photos/seed/feeding/600/300' }}
                    style={styles.bannerImage}
                />
                <FeedingForm />
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: {
        flex: 1,
        backgroundColor: '#F4F8FB',
    },
    container: {
        padding: 16,
    },
    header: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#3A506B',
        marginBottom: 16,
        marginTop: 16,
    },
    bannerImage: {
        width: '100%',
        height: 150,
        borderRadius: 16,
        marginBottom: 24,
    },
});
