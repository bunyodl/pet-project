import { View } from 'react-native';

import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';
import { Text } from '@/shared/ui/text';

import { RECORD_NUMBER } from '../config/record-segments';
import { getLastFive } from '../lib/get-last-five';
import { getRecordSummary } from '../lib/get-record-summary';
import { LastFive } from './last-five';
import { MethodCounts } from './method-counts';
import { RecordBar } from './record-bar';

export function FighterRecordCard({
    record,
}: {
    record: FightingRecordDetailsResponse | undefined;
}) {
    const summary = record ? getRecordSummary(record) : null;

    if (!record || !summary) return null;

    const lastFive = getLastFive(record);

    return (
        <View className="border-border mx-4 mt-6 gap-4 rounded-xl border p-5">
            <View className="flex-row items-baseline justify-between">
                <Text className={`${RECORD_NUMBER} text-ink`}>
                    {summary.value}
                </Text>
                <Text className="text-caption text-text-muted">
                    Wins · Losses · Draws
                </Text>
            </View>
            <RecordBar methods={summary.methods} losses={summary.losses} />
            {summary.methods.length > 0 ? (
                <MethodCounts methods={summary.methods} />
            ) : null}
            {lastFive.length > 0 ? <LastFive results={lastFive} /> : null}
        </View>
    );
}
