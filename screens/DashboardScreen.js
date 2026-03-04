import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, TouchableOpacity, Image } from 'react-native';
import { AppContext } from '../context/AppContext';
import EmptyState from '../components/EmptyState';

const emojis = ['😢', '😕', '😐', '🙂', '😄'];

export default function DashboardScreen({ navigation }) {
    const { feedingRecords, moodRecord, panasScores, journalText, waterCount, incrementWater } = useContext(AppContext);

    const getRecentFeeding = () => {
        if (feedingRecords.length === 0) return null;
        return feedingRecords[0];
    };

    const recent = getRecentFeeding();

    // Empathy Engine Logic
    const isTiredOrSad = panasScores.sikintili >= 3 || panasScores.mutsuz >= 3;
    const empathySuggestion = isTiredOrSad
        ? "Bugün biraz yorucu geçmiş gibi görünüyor. Bebeğin uyuduğunda kendine 5 dakikalık bir bitki çayı molası vermeye ne dersin?"
        : "Harika görünüyorsun! Bu pozitif enerjini günlüğüne not etmeyi unutma.";

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
                <Text style={styles.header}>Kontrol Merkezi</Text>

                <Image
                    source={{ uri: 'https://picsum.photos/seed/dashboardbanner/600/300' }}
                    style={styles.bannerImage}
                />

                {/* Daily Affirmation */}
                <View style={styles.affirmationCard}>
                    <Text style={styles.affirmationText}>"Sen harika bir annesin ve elinden gelenin en iyisini yapıyorsun."</Text>
                </View>

                {/* Empathy Engine */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Günün Önerisi 🌿</Text>
                    <Text style={styles.empathyText}>{empathySuggestion}</Text>
                </View>

                {/* Water Reminder */}
                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Kendim İçin Zaman</Text>
                    <TouchableOpacity style={styles.waterButton} onPress={incrementWater}>
                        <Text style={styles.waterButtonText}>Bugün 1 Bardak Su İçtim 💧 ({waterCount})</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.row}>
                    <View style={[styles.card, { flex: 1, marginRight: 8 }]}>
                        <Text style={styles.cardTitle}>Bugünkü Ruh Hali</Text>
                        {moodRecord !== null ? (
                            <View style={styles.moodContainer}>
                                <Text style={styles.moodEmoji}>{emojis[moodRecord]}</Text>
                                <Text style={styles.moodStatus}>Kaydedildi</Text>
                            </View>
                        ) : (
                            <View style={styles.emptyContainer}>
                                <Text style={styles.noData}>Giriniz</Text>
                            </View>
                        )}
                    </View>

                    <View style={[styles.card, { flex: 1, marginLeft: 8 }]}>
                        <Text style={styles.cardTitle}>Son Günlük</Text>
                        <TouchableOpacity
                            style={styles.journalPreviewContainer}
                            onPress={() => navigation.navigate('Günlük')}
                        >
                            {journalText ? (
                                <Text style={styles.journalPreviewText} numberOfLines={2}>
                                    {journalText}
                                </Text>
                            ) : (
                                <Text style={styles.noData}>Henüz yok.</Text>
                            )}
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Son Besleme</Text>
                    {recent ? (
                        <View style={styles.recentItem}>
                            <Text style={styles.recentType}>{recent.type}</Text>
                            <Text style={styles.recentDetails}>Süre: {Math.floor(recent.duration)} dk</Text>
                            {recent.amount > 0 && <Text style={styles.recentDetails}>Miktar: {Math.floor(recent.amount)} ml</Text>}
                        </View>
                    ) : (
                        <EmptyState onAction={() => navigation.navigate('Beslenme')} />
                    )}
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safe: { flex: 1, backgroundColor: '#F4F8FB' },
    container: { padding: 16 },
    header: { fontSize: 26, fontWeight: 'bold', color: '#3A506B', marginBottom: 16, marginTop: 16 },
    row: { flexDirection: 'row', justifyContent: 'space-between', width: '100%' },
    bannerImage: { width: '100%', height: 140, borderRadius: 16, marginBottom: 16 },
    affirmationCard: {
        backgroundColor: '#E3EDF4', padding: 20, borderRadius: 16, marginBottom: 16,
        shadowColor: '#3A506B', shadowOpacity: 0.1, shadowRadius: 10, elevation: 2,
        alignItems: 'center', justifyContent: 'center'
    },
    affirmationText: { fontSize: 16, fontStyle: 'italic', fontWeight: '500', color: '#5D93B4', textAlign: 'center', lineHeight: 24 },
    card: {
        backgroundColor: '#E3EDF4', padding: 16, borderRadius: 16, marginBottom: 16,
        shadowColor: '#3A506B', shadowOpacity: 0.1, shadowRadius: 10, elevation: 2,
    },
    cardTitle: { fontSize: 16, fontWeight: '700', color: '#3A506B', marginBottom: 12 },
    empathyText: { fontSize: 15, color: '#3A506B', lineHeight: 24, fontWeight: '400' },
    waterButton: {
        backgroundColor: '#8AB6D6', paddingVertical: 14, borderRadius: 16, alignItems: 'center', marginTop: 4,
    },
    waterButtonText: { color: '#F4F8FB', fontSize: 16, fontWeight: '700' },
    moodContainer: { alignItems: 'center', padding: 12, backgroundColor: '#F4F8FB', borderRadius: 16 },
    moodEmoji: { fontSize: 40 },
    moodStatus: { marginTop: 8, fontSize: 12, color: '#5D93B4', fontWeight: '600' },
    emptyContainer: { padding: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F4F8FB', borderRadius: 16 },
    noData: { fontSize: 13, color: '#8AB6D6', fontStyle: 'italic', textAlign: 'center' },
    journalPreviewContainer: { padding: 12, backgroundColor: '#F4F8FB', borderRadius: 16, minHeight: 70, justifyContent: 'center' },
    journalPreviewText: { fontSize: 13, color: '#3A506B', lineHeight: 20 },
    recentItem: { padding: 16, backgroundColor: '#F4F8FB', borderRadius: 16 },
    recentType: { fontSize: 18, fontWeight: 'bold', color: '#3A506B', marginBottom: 8 },
    recentDetails: { fontSize: 14, color: '#3A506B', marginBottom: 4 },
});
