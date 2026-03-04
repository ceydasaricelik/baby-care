import React, { useContext } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { AppContext } from '../context/AppContext';

const labels = ['Hiç', 'Biraz', 'Ortalama', 'Oldukça', 'Çok Fazla'];

export default function PanasSlider({ title, scopeKey }) {
    const { panasScores, updatePanasScores } = useContext(AppContext);
    const value = panasScores[scopeKey];

    return (
        <View style={styles.container}>
            <Text style={styles.title}>{title}</Text>
            <Text style={styles.valueText}>{labels[value]}</Text>
            <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={4}
                step={1}
                value={value}
                onValueChange={(val) => updatePanasScores(scopeKey, val)}
                minimumTrackTintColor="#6E9277"
                maximumTrackTintColor="#8FAF9B"
                thumbTintColor="#6E9277"
            />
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
    },
    title: {
        fontSize: 16,
        color: '#2E2E2E',
        fontWeight: '600',
        marginBottom: 4,
    },
    valueText: {
        fontSize: 14,
        color: '#6E9277',
        marginBottom: 8,
        fontWeight: '500',
    },
    slider: {
        width: '100%',
        height: 40,
    },
});
