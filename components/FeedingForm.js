import React, { useState, useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import Slider from '@react-native-community/slider';
import { AppContext } from '../context/AppContext';

export default function FeedingForm() {
    const { addFeedingRecord } = useContext(AppContext);
    const [type, setType] = useState(null); // Meme, Biberon, Mama
    const [duration, setDuration] = useState(0); // 0-60
    const [amount, setAmount] = useState(0); // 0-240
    const [loading, setLoading] = useState(false);

    const handleSave = () => {
        if (!type) {
            Alert.alert('Uyarı', 'Lütfen besleme türünü seçin.');
            return;
        }

        setLoading(true);
        setTimeout(() => {
            addFeedingRecord({
                id: Date.now().toString(),
                type,
                duration,
                amount,
                date: new Date().toISOString()
            });
            setLoading(false);
            Alert.alert('Başarılı', 'Besleme kaydı başarıyla eklendi.', [
                {
                    text: 'Tamam', onPress: () => {
                        setType(null);
                        setDuration(0);
                        setAmount(0);
                    }
                }
            ]);
        }, 1000);
    };

    return (
        <View style={styles.container}>
            <Text style={styles.label}>Besleme Türü</Text>
            <View style={styles.buttonGroup}>
                {['Meme', 'Biberon', 'Mama'].map(item => (
                    <TouchableOpacity
                        key={item}
                        style={[styles.typeButton, type === item && styles.typeButtonActive]}
                        onPress={() => setType(item)}
                    >
                        <Text style={[styles.typeButtonText, type === item && styles.typeButtonTextActive]}>{item}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Text style={styles.label}>Süre: {Math.floor(duration)} dakika</Text>
            <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={60}
                step={1}
                value={duration}
                onValueChange={setDuration}
                minimumTrackTintColor="#6E9277"
                maximumTrackTintColor="#8FAF9B"
                thumbTintColor="#6E9277"
            />

            <Text style={styles.label}>Miktar: {Math.floor(amount)} ml (Sadece Biberon/Mama)</Text>
            <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={240}
                step={10}
                value={amount}
                onValueChange={setAmount}
                minimumTrackTintColor="#6E9277"
                maximumTrackTintColor="#8FAF9B"
                thumbTintColor="#6E9277"
            />

            <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={loading}>
                {loading ? (
                    <ActivityIndicator color="#FFF" />
                ) : (
                    <Text style={styles.saveButtonText}>Kaydet</Text>
                )}
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#FFF',
        padding: 16,
        borderRadius: 16,
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 2,
    },
    label: {
        fontSize: 16,
        color: '#2E2E2E',
        marginBottom: 8,
        fontWeight: '600',
    },
    buttonGroup: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 24,
    },
    typeButton: {
        flex: 1,
        paddingVertical: 12,
        backgroundColor: '#F5F7F4',
        borderRadius: 16,
        marginHorizontal: 4,
        alignItems: 'center',
    },
    typeButtonActive: {
        backgroundColor: '#8FAF9B',
    },
    typeButtonText: {
        color: '#2E2E2E',
        fontWeight: '500',
    },
    typeButtonTextActive: {
        color: '#FFF',
    },
    slider: {
        width: '100%',
        height: 40,
        marginBottom: 16,
    },
    saveButton: {
        backgroundColor: '#6E9277',
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 8,
    },
    saveButtonText: {
        color: '#FFF',
        fontSize: 16,
        fontWeight: '600',
    },
});
