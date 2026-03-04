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
                minimumTrackTintColor="#8AB6D6"
                maximumTrackTintColor="#5D93B4"
                thumbTintColor="#8AB6D6"
            />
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
    },
    title: {
        fontSize: 16,
        color: '#3A506B',
        fontWeight: '700',
        marginBottom: 4,
    },
    valueText: {
        fontSize: 14,
        color: '#5D93B4',
        marginBottom: 8,
        fontWeight: '700',
    },
    slider: {
        width: '100%',
        height: 40,
    },
});
