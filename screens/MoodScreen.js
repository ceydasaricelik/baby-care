import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TextInput } from 'react-native';
import MoodSlider from '../components/MoodSlider';
import PanasSlider from '../components/PanasSlider';
import { AppContext } from '../context/AppContext';

export default function MoodScreen() {
    const { journalText, updateJournalText } = useContext(AppContext);

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.header}>Ruh Hali & Günlük</Text>

                <MoodSlider />

                <Text style={styles.sectionTitle}>PANAS Testi</Text>
                <PanasSlider title="İlgili" scopeKey="ilgili" />
                <PanasSlider title="Sıkıntılı" scopeKey="sikintili" />
                <PanasSlider title="Heyecanlı" scopeKey="heyecanli" />
                <PanasSlider title="Mutsuz" scopeKey="mutsuz" />

                <Text style={styles.sectionTitle}>Günlük</Text>
                <TextInput
                    style={styles.textArea}
                    placeholder="Bebeğim için bugün... yaptım"
                    placeholderTextColor="#8FAF9B"
                    multiline
                    numberOfLines={4}
                    value={journalText}
                    onChangeText={updateJournalText}
                    textAlignVertical="top"
                />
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
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#2E2E2E',
        marginBottom: 16,
        marginTop: 8,
    },
    textArea: {
        backgroundColor: '#FFF',
        borderWidth: 1,
        borderColor: '#E8EFEA',
        borderRadius: 16,
        padding: 16,
        fontSize: 16,
        color: '#2E2E2E',
        minHeight: 120,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
        marginBottom: 32,
    },
});
