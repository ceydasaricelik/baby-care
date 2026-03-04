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
                minimumTrackTintColor="#8AB6D6"
                maximumTrackTintColor="#5D93B4"
                thumbTintColor="#8AB6D6"
            />

            <Text style={styles.label}>Miktar: {Math.floor(amount)} ml (Sadece Biberon/Mama)</Text>
            <Slider
                style={styles.slider}
                minimumValue={0}
                maximumValue={240}
                step={10}
                value={amount}
                onValueChange={setAmount}
                minimumTrackTintColor="#8AB6D6"
                maximumTrackTintColor="#5D93B4"
                thumbTintColor="#8AB6D6"
            />

            <TouchableOpacity style={styles.saveButton} onPress={handleSave} disabled={loading}>
                {loading ? (
                    <ActivityIndicator color="#F4F8FB" />
                ) : (
                    <Text style={styles.saveButtonText}>Kaydet</Text>
                )}
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: '#E3EDF4',
        padding: 16,
        borderRadius: 16,
        shadowColor: '#3A506B',
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 2,
    },
    label: {
        fontSize: 16,
        color: '#3A506B',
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
        backgroundColor: '#F4F8FB',
        borderRadius: 16,
        marginHorizontal: 4,
        alignItems: 'center',
    },
    typeButtonActive: {
        backgroundColor: '#5D93B4',
    },
    typeButtonText: {
        color: '#3A506B',
        fontWeight: '500',
    },
    typeButtonTextActive: {
        color: '#F4F8FB',
        fontWeight: '700',
    },
    slider: {
        width: '100%',
        height: 40,
        marginBottom: 16,
    },
    saveButton: {
        backgroundColor: '#8AB6D6',
        paddingVertical: 14,
        borderRadius: 16,
        alignItems: 'center',
        marginTop: 8,
    },
    saveButtonText: {
        color: '#F4F8FB',
        fontSize: 16,
        fontWeight: '700',
    },
});
