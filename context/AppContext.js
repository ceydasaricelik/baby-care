import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
    const [feedingRecords, setFeedingRecords] = useState([]);
    const [moodRecord, setMoodRecord] = useState(null); // emoji numeric 0-4
    const [panasScores, setPanasScores] = useState({
        ilgili: 0,
        sikintili: 0,
        heyecanli: 0,
        mutsuz: 0,
    });
    const [journalText, setJournalText] = useState("");
    const [waterCount, setWaterCount] = useState(0);

    const addFeedingRecord = (record) => {
        setFeedingRecords(prev => [record, ...prev]);
    };

    const updateMoodRecord = (score) => {
        setMoodRecord(score);
    };

    const updatePanasScores = (key, value) => {
        setPanasScores(prev => ({ ...prev, [key]: value }));
    };

    const updateJournalText = (text) => {
        setJournalText(text);
    };

    const incrementWater = () => {
        setWaterCount(prev => prev + 1);
    };

    return (
        <AppContext.Provider
            value={{
                feedingRecords,
                moodRecord,
                panasScores,
                journalText,
                waterCount,
                addFeedingRecord,
                updateMoodRecord,
                updatePanasScores,
                updateJournalText,
                incrementWater,
            }}
        >
            {children}
        </AppContext.Provider>
    );
};
