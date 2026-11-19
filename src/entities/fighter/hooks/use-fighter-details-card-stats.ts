import { useState } from 'react';

import { getFightingRecordKey } from '../lib/get-fighting-record-key';
import type {
    DisciplineOption,
    StatsTab,
} from '../types/fighter-stats-card.types';
import type {
    FightingRecordDetailsResponse,
    FightingRecordStatsResponse,
} from '../types/fighting-record-details-response.type';

interface UseFighterDetailsCardStatsProps {
    fightingRecords: FightingRecordDetailsResponse[];
    selectedDiscipline: string;
}

interface UseFighterDetailsCardStatsReturn {
    disciplines: DisciplineOption[];
    recordString: string;
    stats: FightingRecordStatsResponse | null;
    totalWins: number;
    totalLosses: number;
    activeTab: StatsTab;
    setActiveTab: (tab: StatsTab) => void;
}

/**
 * Manages fighter statistics card state and derived data.
 * Handles discipline selection and win/loss tab switching.
 */
export function useFighterDetailsCardStats({
    fightingRecords,
    selectedDiscipline,
}: UseFighterDetailsCardStatsProps): UseFighterDetailsCardStatsReturn {
    const disciplines: DisciplineOption[] = fightingRecords.map(record => {
        const key = getFightingRecordKey(record);
        return {
            value: key,
            label: key,
            discipline: record.discipline,
            isPro: record.isPro,
        };
    });

    const [activeTab, setActiveTab] = useState<StatsTab>('wins');

    const currentRecord = fightingRecords.find(
        record => getFightingRecordKey(record) === selectedDiscipline,
    );

    // Record string (W-L-D)
    let recordString = '0-0-0';
    if (currentRecord?.stats) {
        const { wins, losses, draws } = currentRecord.stats;
        recordString = `${String(wins)}-${String(losses)}-${String(draws)}`;
    }

    return {
        disciplines,
        recordString,
        stats: currentRecord?.stats ?? null,
        totalWins: currentRecord?.stats?.wins ?? 0,
        totalLosses: currentRecord?.stats?.losses ?? 0,
        activeTab,
        setActiveTab,
    };
}
