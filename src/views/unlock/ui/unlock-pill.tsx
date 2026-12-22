import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { PILL_TONES } from '../config/unlock-pill';
import type { PillTone } from '../types/unlock-content.type';

type UnlockPillProps = {
    label: string;
    tone: PillTone;
};

export function UnlockPill({ label, tone }: UnlockPillProps) {
    const classes = PILL_TONES[tone];

    return (
        <View
            className={cn(
                'rounded-pill h-8 justify-center px-3.5',
                classes.box,
            )}
        >
            <Text className={cn('text-caption font-bold', classes.text)}>
                {label}
            </Text>
        </View>
    );
}
