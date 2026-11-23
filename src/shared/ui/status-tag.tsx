import { cva, type VariantProps } from 'class-variance-authority';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

const statusTagVariants = cva(
    'rounded-pill h-6.5 flex-row items-center self-start px-2.5',
    {
        variants: {
            variant: {
                upcoming: 'bg-primary-soft',
                final: 'bg-win-bg',
                cancelled: 'bg-loss-bg',
                neutral: 'border-border border',
            },
        },
        defaultVariants: { variant: 'neutral' },
    },
);

const statusTagTextVariants = cva('text-micro leading-none', {
    variants: {
        variant: {
            upcoming: 'text-primary-text font-semibold',
            final: 'text-win font-semibold',
            cancelled: 'text-loss font-semibold',
            neutral: 'text-foreground font-medium',
        },
    },
    defaultVariants: { variant: 'neutral' },
});

type StatusTagProps = VariantProps<typeof statusTagVariants> & {
    label: string;
    className?: string;
};

function StatusTag({ variant, label, className }: StatusTagProps) {
    return (
        <View className={cn(statusTagVariants({ variant }), className)}>
            <Text className={statusTagTextVariants({ variant })}>{label}</Text>
        </View>
    );
}

export type { StatusTagProps };
export { StatusTag };
