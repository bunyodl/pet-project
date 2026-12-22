import { View } from 'react-native';

import type { FightingRecordDetailsResponse } from '@/entities/fighter';

import { Text } from '@/shared/ui/text';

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
        <View className="border-border mx-4 mt-5.5 gap-4 rounded-xl border p-4">
            <View className="gap-1">
                <Text className="font-display text-number-lg text-ink">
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
