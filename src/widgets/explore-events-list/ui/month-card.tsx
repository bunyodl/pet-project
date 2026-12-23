import { Pressable } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { ExploreMonth } from '../types/explore-events.type';

interface MonthCardProps {
    month: ExploreMonth;
    selected: boolean;
    onPress: () => void;
}

export function MonthCard({ month, selected, onPress }: MonthCardProps) {
    const count = `${month.count} ${month.count === 1 ? 'event' : 'events'}`;

    return (
        <Pressable
            role="tab"
            aria-selected={selected}
            aria-label={`${month.label} ${month.year}, ${count}`}
            onPress={onPress}
            className={cn(
                'h-18 w-18 items-center justify-center rounded-lg',
                selected ? 'bg-navy' : 'border-border bg-background border',
            )}
        >
            <Text
                className={cn(
                    'text-micro font-semibold opacity-70',
                    selected ? 'text-on-dark' : 'text-foreground',
                )}
            >
                {month.year}
            </Text>
            <Text
                className={cn(
                    'text-body-lg font-bold',
                    selected ? 'text-on-dark' : 'text-foreground',
                )}
            >
                {month.label}
            </Text>
            <Text
                className={cn(
                    'text-tab-label opacity-70',
                    selected ? 'text-on-dark' : 'text-foreground',
                )}
            >
                {count}
            </Text>
        </Pressable>
    );
}
