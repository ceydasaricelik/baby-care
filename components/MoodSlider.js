import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { AppContext } from '../context/AppContext';

const emojis = ['😢', '😕', '😐', '🙂', '😄'];

export default function MoodSlider() {
    const { moodRecord, updateMoodRecord } = useContext(AppContext);

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Genel Ruh Hali</Text>
            <Text style={styles.emojiText}>
                {moodRecord !== null ? emojis[moodRecord] : '😐'}
            </Text>
            <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={4}
                step={1}
                value={moodRecord || 2}
                onValueChange={updateMoodRecord}
                minimumTrackTintColor="#6E9277"
                maximumTrackTintColor="#8FAF9B"
                thumbTintColor="#6E9277"
            />
            <View style={styles.emojiRow}>
                {emojis.map((emoji, idx) => (
                    <Text key={idx} style={styles.smallEmoji}>{emoji}</Text>
                ))}
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
        alignItems: 'center',
    },
    label: {
        fontSize: 16,
        color: '#2E2E2E',
        fontWeight: '600',
        marginBottom: 16,
        alignSelf: 'flex-start',
    },
    emojiText: {
        fontSize: 48,
        marginBottom: 16,
    },
    slider: {
        width: '100%',
        height: 40,
    },
    emojiRow: {
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingHorizontal: 8,
    },
    smallEmoji: {
        fontSize: 20,
    },
});
