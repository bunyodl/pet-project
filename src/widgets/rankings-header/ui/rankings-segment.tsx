import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { RankingsKind } from '../types/rankings-kind.type';

const OPTIONS: { value: RankingsKind; label: string }[] = [
    { value: 'fans', label: 'Fans' },
    { value: 'fighters', label: 'Fighters' },
];

type RankingsSegmentProps = {
    active: RankingsKind;
    onSelect: (kind: RankingsKind) => void;
};

export function RankingsSegment({ active, onSelect }: RankingsSegmentProps) {
    return (
        <View
            role="tablist"
            aria-label="Rankings type"
            className="bg-surface flex-row gap-1 rounded-lg p-1"
        >
            {OPTIONS.map(option => {
                const selected = option.value === active;
                return (
                    <Pressable
                        key={option.value}
                        role="tab"
                        aria-selected={selected}
                        onPress={() => {
                            if (!selected) onSelect(option.value);
                        }}
                        className={cn(
                            'h-10 flex-1 items-center justify-center rounded-[11px]',
                            selected && 'bg-background shadow-card',
                        )}
                    >
                        <Text
                            className={cn(
                                'text-body-sm',
                                selected
                                    ? 'text-foreground font-semibold'
                                    : 'text-text-muted font-medium',
                            )}
                        >
                            {option.label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
}
