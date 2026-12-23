import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

interface FightCenterPillProps {
    hasWinner: boolean;
}

export function FightCenterPill({ hasWinner }: FightCenterPillProps) {
    return (
        <View
            className={cn(
                'shrink-0 rounded-md px-3 py-2',
                hasWinner ? 'bg-fighter-won' : 'bg-on-dark-fill',
            )}
        >
            <Text
                aria-label={hasWinner ? 'Winner' : 'Versus'}
                className={cn(
                    'font-display text-on-dark',
                    hasWinner ? 'text-body-lg' : 'text-section',
                )}
            >
                {hasWinner ? 'W' : 'VS'}
            </Text>
        </View>
    );
}
