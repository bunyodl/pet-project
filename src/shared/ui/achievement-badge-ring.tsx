import { View } from 'react-native';

import { RING_OPACITY } from '@/shared/config/kit/achievement-badge';
import { cn } from '@/shared/lib/class-names/cn';
import { badgeCorners } from '@/shared/ui/achievement-badge-corners';
import { RARITY_CLASSES, type Rarity, SOLID_RING } from '@/shared/ui/achievement-badge-palette';

interface AchievementBadgeRingProps {
    rarity: Rarity;
    size: number;
    big: number;
    small: number;
}

function AchievementBadgeRing({ rarity, size, big, small }: AchievementBadgeRingProps) {
    return (
        <View
            aria-hidden
            className={cn('absolute', RARITY_CLASSES[rarity].ring)}
            style={{
                inset: Math.round(size * 0.08),
                borderWidth: 1,
                borderStyle: SOLID_RING.includes(rarity) ? 'solid' : 'dashed',
                opacity: RING_OPACITY,
                ...badgeCorners(Math.round(big * 0.8), Math.round(small * 0.8)),
            }}
        />
    );
}

export { AchievementBadgeRing };
