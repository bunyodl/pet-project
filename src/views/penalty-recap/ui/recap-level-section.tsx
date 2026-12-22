import { Shield } from 'lucide-react-native';
import { View } from 'react-native';

import { PREDICTION_TIER_CONFIG } from '@/entities/prediction';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { LEVEL_MEDAL } from '../config/recap-motion';
import type { Recap } from '../lib/build-recap';
import { RecapBar } from './recap-bar';

export function RecapLevelSection({ level }: { level: Recap['level'] }) {
    const Medal = PREDICTION_TIER_CONFIG[level.tier].Icon;

    return (
        <View
            aria-label="Level progress"
            className="bg-surface greyball-border gap-2.5 p-4"
        >
            <View className="flex-row items-center gap-3">
                <Medal aria-hidden {...LEVEL_MEDAL} />
                <Text className="text-body text-ink flex-1 font-semibold">
                    {level.title}
                </Text>
                <Text className="text-caption text-text-muted">{level.xp}</Text>
            </View>
            <RecapBar
                fromPercent={level.fromPercent}
                toPercent={level.toPercent}
            />
            <View className="flex-row items-center gap-1.5">
                <Icon
                    as={Shield}
                    className="text-text-muted size-[13px]"
                    strokeWidth={2.2}
                />
                <Text className="text-caption text-text-muted">
                    {level.floorNote}
                </Text>
            </View>
        </View>
    );
}
