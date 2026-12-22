import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';

import { METHOD_SEGMENTS } from '../config/record-segments';

export type MethodCount = (typeof METHOD_SEGMENTS)[number] & { count: number };

export type RecordSummary = {
    value: string;
    methods: MethodCount[];
    losses: number;
};

export function getRecordSummary(
    record: FightingRecordDetailsResponse,
): RecordSummary | null {
    const { stats } = record;

    if (!stats) {
        return record.record
            ? { value: record.record, methods: [], losses: 0 }
            : null;
    }

    return {
        value: `${stats.wins}-${stats.losses}-${stats.draws}`,
        methods: METHOD_SEGMENTS.map(segment => ({
            ...segment,
            count: stats.winStats[segment.key].total,
        })),
        losses: stats.losses,
    };
}
