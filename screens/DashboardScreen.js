import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView } from 'react-native';
import { AppContext } from '../context/AppContext';
import EmptyState from '../components/EmptyState';

const emojis = ['😢', '😕', '😐', '🙂', '😄'];

export default function DashboardScreen({ navigation }) {
    const { feedingRecords, moodRecord } = useContext(AppContext);

    const getRecentFeeding = () => {
        if (feedingRecords.length === 0) return null;
        return feedingRecords[0];
    };

    const recent = getRecentFeeding();

    return (
        <SafeAreaView style={styles.safe}>
            <ScrollView contentContainerStyle={styles.container}>
                <Text style={styles.header}>Dashboard</Text>

                <View style={styles.card}>
                    <Text style={styles.cardTitle}>Bugünkü Ruh Hali</Text>
                    {moodRecord !== null ? (
                        <View style={styles.moodContainer}>
                            <Text style={styles.moodEmoji}>{emojis[moodRecord]}</Text>
                            <Text style={styles.moodStatus}>Kaydedildi</Text>
                        </View>
                    ) : (
                        <View style={styles.emptyContainer}>
                            <Text style={styles.noData}>Henüz ruh hali girilmedi.</Text>
                        </View>
                    )}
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
                        <EmptyState onAction={() => navigation.navigate('Feeding Tracker')} />
                    )}
                </View>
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
    card: {
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    cardTitle: {
        fontSize: 18,
        fontWeight: '600',
        color: '#2E2E2E',
        marginBottom: 16,
    },
    moodContainer: {
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#E8EFEA',
        borderRadius: 16,
    },
    moodEmoji: {
        fontSize: 48,
    },
    moodStatus: {
        marginTop: 8,
        fontSize: 14,
        color: '#6E9277',
        fontWeight: '500',
    },
    emptyContainer: {
        padding: 16,
        alignItems: 'center',
        justifyContent: 'center',
    },
    noData: {
        fontSize: 14,
        color: '#8FAF9B',
        fontStyle: 'italic',
    },
    recentItem: {
        padding: 16,
        backgroundColor: '#E8EFEA',
        borderRadius: 16,
    },
    recentType: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2E2E2E',
        marginBottom: 8,
    },
    recentDetails: {
        fontSize: 14,
        color: '#2E2E2E',
        marginBottom: 4,
    },
});
