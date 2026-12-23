import { cva, type VariantProps } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type OptionCardGroupProps = React.ComponentProps<typeof View> & {
    'aria-label': string;
    className?: string;
};

function OptionCardGroup({ className, ...props }: OptionCardGroupProps) {
    return <View role="radiogroup" className={cn('gap-2', className)} {...props} />;
}

// Selected: the 1 px border becomes 2 px, so padding gives the pixel back.
const optionCardVariants = cva('bg-background border-border border active:opacity-70', {
    variants: {
        layout: {
            row: 'min-h-15 flex-row items-center justify-between gap-3 rounded-lg px-4 py-2',
            stacked: 'items-center gap-1.5 rounded-xl px-2 py-3.5',
        },
        selected: { true: 'border-primary bg-primary-wash border-2', false: '' },
    },
    compoundVariants: [
        { layout: 'row', selected: true, className: 'px-[15px] py-[7px]' },
        { layout: 'stacked', selected: true, className: 'px-[7px] py-[13px]' },
    ],
    defaultVariants: { layout: 'row' },
});

type OptionCardProps = Omit<VariantProps<typeof optionCardVariants>, 'selected'> & {
    title: string;
    subtitle?: string;
    selected: boolean;
    onSelect: () => void;
    media?: ReactNode;
    children?: ReactNode;
    className?: string;
};

function OptionCard({
    layout,
    title,
    subtitle,
    selected,
    onSelect,
    media,
    children,
    className,
}: OptionCardProps) {
    const stacked = layout === 'stacked';

    return (
        <Pressable
            role="radio"
            aria-checked={selected}
            onPress={onSelect}
            className={cn(optionCardVariants({ layout, selected }), className)}
        >
            {media}
            <View className={cn(!stacked && 'flex-1')}>
                <Text
                    numberOfLines={stacked ? 2 : undefined}
                    className={cn(
                        'text-body text-foreground font-semibold',
                        stacked && 'text-center',
                    )}
                >
                    {title}
                </Text>
                {subtitle !== undefined ? (
                    <Text
                        className={cn(
                            'text-caption text-text-muted',
                            stacked ? 'mt-1.5 text-center' : 'mt-0.5',
                        )}
                    >
                        {subtitle}
                    </Text>
                ) : null}
            </View>
            {children}
            {stacked ? null : (
                <View
                    aria-hidden
                    className={cn(
                        'border-control-off rounded-pill size-5.5 border-2',
                        selected && 'border-primary border-[7px]',
                    )}
                />
            )}
        </Pressable>
    );
}

export type { OptionCardGroupProps, OptionCardProps };
export { OptionCard, OptionCardGroup };
