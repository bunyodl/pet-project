import { cva, type VariantProps } from 'class-variance-authority';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { PulseDot } from '@/shared/ui/pulse-dot';
import { Text } from '@/shared/ui/text';

const tagVariants = cva('flex-row items-center gap-1.25 self-start px-2', {
    variants: {
        variant: {
            win: 'bg-win-bg h-5.5',
            loss: 'bg-loss-bg h-5.5',
            gold: 'bg-gold-bg h-5.5',
            blue: 'bg-primary-soft h-5.5',
            live: 'bg-live h-6',
        },
        shape: { tag: 'rounded-sm', pill: 'rounded-pill' },
    },
    defaultVariants: { variant: 'blue', shape: 'tag' },
});

const tagTextVariants = cva('font-bold', {
    variants: {
        variant: {
            win: 'text-tab-label text-win leading-none tracking-[0.3px]',
            loss: 'text-tab-label text-loss leading-none tracking-[0.3px]',
            gold: 'text-tab-label text-gold-text leading-none tracking-[0.3px]',
            blue: 'text-tab-label text-primary-text leading-none tracking-[0.3px]',
            live: 'text-micro text-on-dark leading-none tracking-[0.5px] uppercase',
        },
    },
    defaultVariants: { variant: 'blue' },
});

type TagProps = VariantProps<typeof tagVariants> & {
    label: string;
    className?: string;
};

function Tag({ variant, shape, label, className }: TagProps) {
    return (
        <View className={cn(tagVariants({ variant, shape }), className)}>
            {variant === 'live' ? <PulseDot className="bg-on-dark" /> : null}
            <Text className={tagTextVariants({ variant })}>{label}</Text>
        </View>
    );
}

export type { TagProps };
export { Tag };
