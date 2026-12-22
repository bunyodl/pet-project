import { type ComponentRef, useRef } from 'react';
import { Pressable, ScrollView } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

const GUTTER = 16;

type FilterChipOption<T extends string> = { value: T; label: string };

type FilterChipsProps<T extends string> = {
    options: readonly FilterChipOption<T>[];
    value: T;
    onValueChange: (value: T) => void;
    className?: string;
};

function FilterChips<T extends string>({
    options,
    value,
    onValueChange,
    className,
}: FilterChipsProps<T>) {
    const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
    const shownSelected = useRef(false);

    return (
        <ScrollView
            ref={scrollRef}
            role="radiogroup"
            horizontal
            showsHorizontalScrollIndicator={false}
            className={cn('h-9 grow-0', className)}
            contentContainerClassName="gap-2 px-4"
        >
            {options.map(option => {
                const selected = option.value === value;
                return (
                    <Pressable
                        key={option.value}
                        role="radio"
                        aria-checked={selected}
                        hitSlop={{ top: 4, bottom: 4 }}
                        onPress={() => onValueChange(option.value)}
                        onLayout={event => {
                            if (!selected || shownSelected.current) return;
                            shownSelected.current = true;
                            scrollRef.current?.scrollTo({
                                x: Math.max(
                                    0,
                                    event.nativeEvent.layout.x - GUTTER,
                                ),
                                animated: false,
                            });
                        }}
                        className={cn(
                            'rounded-pill h-9 items-center justify-center border px-3.5',
                            selected
                                ? 'bg-foreground border-foreground'
                                : 'border-border bg-background',
                        )}
                    >
                        <Text
                            numberOfLines={1}
                            className={cn(
                                'text-body-sm font-medium',
                                selected ? 'text-on-dark' : 'text-foreground',
                            )}
                        >
                            {option.label}
                        </Text>
                    </Pressable>
                );
            })}
        </ScrollView>
    );
}

export type { FilterChipOption };
export { FilterChips };
