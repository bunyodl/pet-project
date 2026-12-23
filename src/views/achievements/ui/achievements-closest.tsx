import { type ComponentRef, useRef } from 'react';
import { Pressable, type View } from 'react-native';

import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { entryProgress } from '@/shared/api/mock/achievements/entry-progress';
import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { Text } from '@/shared/ui/text';

interface AchievementsClosestProps {
    entry: AchievementEntry;
    onPress: (id: string, opener: FocusTarget) => void;
}

export function AchievementsClosest({ entry, onPress }: AchievementsClosestProps) {
    const closestRef = useRef<ComponentRef<typeof View>>(null);
    const progress = entryProgress(entry);

    return (
        <Pressable
            ref={closestRef}
            role="button"
            aria-label={`Closest: ${entry.name} ${progress ?? ''}`}
            onPress={() => onPress(entry.id, closestRef)}
            className="bg-primary-soft flex-row items-center justify-between gap-2.5 rounded-lg px-3.5 py-3 active:opacity-70"
        >
            <Text className="text-body-sm text-primary-text font-medium">
                {`Closest: ${entry.name}`}
            </Text>
            <Text className="text-body-sm text-primary-text font-bold">{progress}</Text>
        </Pressable>
    );
}
