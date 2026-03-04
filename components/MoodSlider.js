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
                value={moodRecord !== null ? moodRecord : 2}
                onValueChange={updateMoodRecord}
                minimumTrackTintColor="#8AB6D6"
                maximumTrackTintColor="#5D93B4"
                thumbTintColor="#8AB6D6"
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
        backgroundColor: '#E3EDF4',
        padding: 16,
        borderRadius: 16,
        marginBottom: 16,
        shadowColor: '#3A506B',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 2,
        alignItems: 'center',
    },
    label: {
        fontSize: 16,
        color: '#3A506B',
        fontWeight: '700',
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
