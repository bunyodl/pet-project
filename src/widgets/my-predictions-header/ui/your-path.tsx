import { View } from 'react-native';

import type { PredictionTier } from '@/entities/prediction';

import { Text } from '@/shared/ui/text';

import { TIER_ORDER } from '../config/my-predictions-header-config';
import { PathMedal } from './path-medal';

function placeOf(index: number, currentIndex: number) {
    if (index === currentIndex) return 'current';
    return index < currentIndex ? 'past' : 'future';
}

export function YourPath({ tier }: { tier: PredictionTier }) {
    const currentIndex = TIER_ORDER.indexOf(tier);

    return (
        <View className="mx-4 mt-6 gap-3">
            <Text
                role="heading"
                className="text-card-title text-ink font-semibold"
            >
                Your Path
            </Text>
            <View className="flex-row items-end gap-1">
                {TIER_ORDER.map((name, index) => (
                    <PathMedal
                        key={name}
                        tier={name}
                        place={placeOf(index, currentIndex)}
                    />
                ))}
            </View>
        </View>
    );
}
