import { View } from 'react-native';

import { Progress } from '@/shared/ui/progress';
import { Skeleton } from '@/shared/ui/skeleton';
import { Text } from '@/shared/ui/text';

import type { EntriesSummary } from '../lib/summarize-entries';
import { AchievementsClosest } from './achievements-closest';

type AchievementsSummaryProps = {
    summary: EntriesSummary | null;
    onOpen: (id: string) => void;
};

export function AchievementsSummary({
    summary,
    onOpen,
}: AchievementsSummaryProps) {
    return (
        <View className="mt-2 gap-2 px-4">
            <View className="flex-row items-baseline justify-between">
                <Text
                    role="heading"
                    aria-level={1}
                    className="text-display font-semibold"
                >
                    Achievements
                </Text>
                {summary === null ? (
                    <Skeleton className="h-5 w-12" />
                ) : (
                    <Text
                        aria-label={`${String(summary.earned)} of ${String(summary.total)} earned`}
                        className="font-display text-card-title"
                    >
                        {summary.earned}
                        <Text className="font-display text-card-title text-text-muted">
                            {`/${String(summary.total)}`}
                        </Text>
                    </Text>
                )}
            </View>
            <Progress
                value={
                    summary === null
                        ? 0
                        : (summary.earned / summary.total) * 100
                }
                className="h-2 rounded-xs"
                indicatorClassName="rounded-xs"
            />
            {summary?.closest ? (
                <AchievementsClosest entry={summary.closest} onPress={onOpen} />
            ) : null}
        </View>
    );
}
