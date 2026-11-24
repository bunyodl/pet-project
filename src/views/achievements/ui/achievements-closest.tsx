import { Pressable } from 'react-native';

import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { entryProgress } from '@/shared/api/mock/achievements/entry-progress';
import { Text } from '@/shared/ui/text';

type AchievementsClosestProps = {
    entry: AchievementEntry;
    onPress: (id: string) => void;
};

export function AchievementsClosest({
    entry,
    onPress,
}: AchievementsClosestProps) {
    const progress = entryProgress(entry);

    return (
        <Pressable
            role="button"
            aria-label={`Closest: ${entry.name} ${progress ?? ''}`}
            onPress={() => onPress(entry.id)}
            className="bg-primary-soft flex-row items-center justify-between gap-2.5 rounded-lg px-3.5 py-3 active:opacity-70"
        >
            <Text className="text-body-sm text-primary-text font-medium">
                {`Closest: ${entry.name}`}
            </Text>
            <Text className="text-body-sm text-primary-text font-bold">
                {progress}
            </Text>
        </Pressable>
    );
}
