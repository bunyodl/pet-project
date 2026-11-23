import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

type OptionCardGroupProps = React.ComponentProps<typeof View> & {
    'aria-label': string;
    className?: string;
};

function OptionCardGroup({ className, ...props }: OptionCardGroupProps) {
    return (
        <View role="radiogroup" className={cn('gap-2', className)} {...props} />
    );
}

type OptionCardProps = {
    title: string;
    subtitle?: string;
    selected: boolean;
    onSelect: () => void;
    className?: string;
};

// Selected: the 1 px border becomes 2 px, so padding gives the pixel back.
function OptionCard({
    title,
    subtitle,
    selected,
    onSelect,
    className,
}: OptionCardProps) {
    return (
        <Pressable
            role="radio"
            aria-checked={selected}
            onPress={onSelect}
            className={cn(
                'bg-background border-border min-h-15 flex-row items-center justify-between gap-3 rounded-lg border px-4 py-2 active:opacity-70',
                selected &&
                    'border-primary bg-primary-wash border-2 px-[15px] py-[7px]',
                className,
            )}
        >
            <View className="flex-1">
                <Text className="text-body text-foreground font-semibold">
                    {title}
                </Text>
                {subtitle !== undefined ? (
                    <Text className="text-caption text-text-muted mt-0.5">
                        {subtitle}
                    </Text>
                ) : null}
            </View>
            <View
                aria-hidden
                className={cn(
                    'border-control-off rounded-pill size-5.5 border-2',
                    selected && 'border-primary border-[7px]',
                )}
            />
        </Pressable>
    );
}

export type { OptionCardGroupProps, OptionCardProps };
export { OptionCard, OptionCardGroup };
