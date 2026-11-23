import { View } from 'react-native';

import type { RankMovement } from '@/shared/api/mock/rankings/rankings';
import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { formatMovement } from '../lib/format-movement';

const TONES = {
    up: 'bg-win-bg',
    new: 'bg-win-bg',
    down: 'bg-loss-bg',
    same: 'bg-surface',
};

const TEXT_TONES = {
    up: 'text-win',
    new: 'text-win',
    down: 'text-loss',
    same: 'text-text-muted',
};

export function MovementPill({ movement }: { movement: RankMovement }) {
    const { label, spoken } = formatMovement(movement);

    return (
        <View
            className={cn(
                'rounded-pill h-6.5 min-w-10 items-center justify-center px-2',
                TONES[movement.kind],
            )}
        >
            <Text
                aria-label={spoken}
                className={cn(
                    'text-micro font-bold',
                    TEXT_TONES[movement.kind],
                )}
            >
                {label}
            </Text>
        </View>
    );
}
