import { Pressable } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

interface FilterChipProps {
    label: string;
    selected: boolean;
    onPress: () => void;
    onSelectedLayout: (x: number) => void;
}

function FilterChip({ label, selected, onPress, onSelectedLayout }: FilterChipProps) {
    return (
        <Pressable
            role="radio"
            aria-checked={selected}
            hitSlop={{ top: 4, bottom: 4 }}
            onPress={onPress}
            onLayout={event => {
                if (selected) {
                    onSelectedLayout(event.nativeEvent.layout.x);
                }
            }}
            className={cn(
                'rounded-pill h-9 items-center justify-center border px-3.5',
                selected ? 'bg-foreground border-foreground' : 'border-border bg-background',
            )}
        >
            <Text
                numberOfLines={1}
                className={cn(
                    'text-body-sm font-medium',
                    selected ? 'text-on-dark' : 'text-foreground',
                )}
            >
                {label}
            </Text>
        </Pressable>
    );
}

export { FilterChip };
