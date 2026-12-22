import { cva } from 'class-variance-authority';
import { View } from 'react-native';

import type { FeedRowItem } from '@/features/notifications-feed';

import { Text } from '@/shared/ui/text';

const tileVariants = cva('size-11 shrink-0 items-center justify-center', {
    variants: {
        kind: {
            event: 'bg-navy greyball-border rounded-none',
            fighter: 'bg-primary-tint rounded-full',
            win: 'bg-win-bg rounded-full',
            warn: 'bg-gold-bg rounded-full',
        },
    },
});

const badgeVariants = cva('', {
    variants: {
        kind: {
            event: 'text-on-dark text-micro font-bold',
            fighter: 'text-primary text-body-sm font-semibold',
            win: 'text-win text-body-sm font-bold',
            warn: 'text-gold-text text-body-lg font-bold',
        },
    },
});

export function FeedRowIcon({
    kind,
    badge,
}: Pick<FeedRowItem, 'kind' | 'badge'>) {
    return (
        <View aria-hidden className={tileVariants({ kind })}>
            <Text className={badgeVariants({ kind })}>{badge}</Text>
        </View>
    );
}
