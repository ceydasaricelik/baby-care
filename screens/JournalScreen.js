import React, { useContext } from 'react';
import { Text, StyleSheet, ScrollView, SafeAreaView, TextInput, Image } from 'react-native';
import { AppContext } from '../context/AppContext';

export default function JournalScreen() {
    const { journalText, updateJournalText } = useContext(AppContext);

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.header}>Günlük</Text>

                <Image
                    source={{ uri: 'https://picsum.photos/seed/journal/600/300' }}
                    style={styles.bannerImage}
                />

                <Text style={styles.sectionTitle}>Bugün bebeğim için ve kendim için neler yaptım?</Text>
                <TextInput
                    style={styles.textArea}
                    placeholder="İçini dökebilirsin..."
                    placeholderTextColor="#8AB6D6"
                    multiline
                    numberOfLines={10}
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
        marginBottom: 16,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#3A506B',
        marginBottom: 16,
        lineHeight: 26,
    },
    textArea: {
        backgroundColor: '#E3EDF4',
        borderRadius: 16,
        padding: 16,
        fontSize: 16,
        color: '#3A506B',
        minHeight: 250,
        shadowColor: '#3A506B',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 2,
        marginBottom: 32,
    },
});
