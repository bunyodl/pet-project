import { View } from 'react-native';

import type { RankMovement } from '@/shared/api/mock/rankings/rankings';
import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { MOVEMENT_TONES } from '../config/rankings-config';
import { formatMovement } from '../lib/format-movement';

export function MovementPill({ movement }: { movement: RankMovement }) {
    const { label, spoken } = formatMovement(movement);
    const tone = MOVEMENT_TONES[movement.kind];

    return (
        <View
            className={cn('rounded-pill h-6.5 min-w-10 items-center justify-center px-2', tone.box)}
        >
            <Text aria-label={spoken} className={cn('text-micro font-bold', tone.text)}>
                {label}
            </Text>
        </View>
    );
}
