import { Star } from 'lucide-react-native';
import { View } from 'react-native';
import { useCSSVariable } from 'uniwind';

import type { TierStars } from '@/entities/prediction';

import { Icon } from '@/shared/ui/icon';

import { STAR_SIZE } from '../config/my-predictions-header-config';

function colorOf(value: string | number | undefined): string | undefined {
    return typeof value === 'string' ? value : undefined;
}

export function TierStarsRow({ stars }: { stars: TierStars }) {
    const gold = colorOf(useCSSVariable('--color-gold-border'));
    const empty = colorOf(useCSSVariable('--color-border'));

    if (stars.total === 0) {
        return null;
    }

    return (
        <View
            role="img"
            aria-label={`${String(stars.filled)} of ${String(stars.total)} stars`}
            className="-mt-1 flex-row gap-1"
        >
            {Array.from({ length: stars.total }, (_, index) => {
                const color = index < stars.filled ? gold : empty;
                return (
                    <Icon
                        key={`star-${String(index)}`}
                        as={Star}
                        size={STAR_SIZE}
                        strokeWidth={0}
                        {...(color ? { fill: color, color } : {})}
                    />
                );
            })}
        </View>
    );
}
