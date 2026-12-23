import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { PulseDot } from '@/shared/ui/pulse-dot';
import { Text } from '@/shared/ui/text';

import type { FightHeaderStatus } from '../types/fight-header-props.type';

interface FightStatusPillProps {
    status: FightHeaderStatus;
}

export function FightStatusPill({ status }: FightStatusPillProps) {
    const live = status.tone === 'live';

    return (
        <View
            role="status"
            className={cn(
                'rounded-pill min-h-8 flex-row items-center gap-2 self-center px-3.5 py-1.5',
                live ? 'bg-live/18' : 'bg-on-dark-fill',
            )}
        >
            {live ? <PulseDot variant="ripple" className="size-2" /> : null}
            <Text className="text-caption text-on-dark text-center font-semibold">
                {status.text}
            </Text>
        </View>
    );
}
