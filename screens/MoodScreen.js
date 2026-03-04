import React from 'react';
import { Text, StyleSheet, ScrollView, SafeAreaView, Image } from 'react-native';
import MoodSlider from '../components/MoodSlider';
import PanasSlider from '../components/PanasSlider';

export default function MoodScreen() {
    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.header}>Duygu Durumu</Text>
                <Image
                    source={{ uri: 'https://picsum.photos/seed/mood/600/300' }}
                    style={styles.bannerImage}
                />

                <MoodSlider />

                <Text style={styles.sectionTitle}>PANAS Testi</Text>
                <PanasSlider title="İlgili" scopeKey="ilgili" />
                <PanasSlider title="Sıkıntılı" scopeKey="sikintili" />
                <PanasSlider title="Heyecanlı" scopeKey="heyecanli" />
                <PanasSlider title="Mutsuz" scopeKey="mutsuz" />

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
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#3A506B',
        marginBottom: 16,
        marginTop: 8,
    },
});
