import { type ComponentRef, useRef } from 'react';
import { ScrollView } from 'react-native';

import { SCROLL_GUTTER } from '@/shared/config/kit/filter-chips';
import { cn } from '@/shared/lib/class-names/cn';
import { FilterChip } from '@/shared/ui/filter-chip';

interface FilterChipOption<T extends string> {
    value: T;
    label: string;
}

interface FilterChipsProps<T extends string> {
    options: readonly FilterChipOption<T>[];
    value: T;
    onValueChange: (value: T) => void;
    className?: string;
}

function FilterChips<T extends string>({
    options,
    value,
    onValueChange,
    className,
}: FilterChipsProps<T>) {
    const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);
    const shownSelected = useRef(false);

    const showSelected = (x: number) => {
        if (shownSelected.current) {
            return;
        }
        shownSelected.current = true;
        scrollRef.current?.scrollTo({ x: Math.max(0, x - SCROLL_GUTTER), animated: false });
    };

    return (
        <ScrollView
            ref={scrollRef}
            role="radiogroup"
            horizontal
            showsHorizontalScrollIndicator={false}
            className={cn('h-9 grow-0', className)}
            contentContainerClassName="gap-2 px-4"
        >
            {options.map(option => (
                <FilterChip
                    key={option.value}
                    label={option.label}
                    selected={option.value === value}
                    onPress={() => onValueChange(option.value)}
                    onSelectedLayout={showSelected}
                />
            ))}
        </ScrollView>
    );
}

export type { FilterChipOption };
export { FilterChips };
