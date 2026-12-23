import Animated from 'react-native-reanimated';

import { BADGE_ICON_STROKE } from '@/shared/config/kit/achievement-badge';
import { cn } from '@/shared/lib/class-names/cn';
import { burstIn } from '@/shared/ui/achievement-badge-burst';
import { badgeCorners } from '@/shared/ui/achievement-badge-corners';
import {
    BADGE_ICONS,
    type BadgeIconName,
    RARITY_CLASSES,
    type Rarity,
    RINGLESS,
} from '@/shared/ui/achievement-badge-palette';
import { AchievementBadgeRing } from '@/shared/ui/achievement-badge-ring';
import { AchievementBadgeTier } from '@/shared/ui/achievement-badge-tier';
import { Icon } from '@/shared/ui/icon';

interface AchievementBadgeProps {
    icon: BadgeIconName;
    rarity: Rarity;
    size: number;
    label?: string;
    tier?: string;
    animate?: boolean;
    delay?: number;
    className?: string;
}

function AchievementBadge({
    icon,
    rarity,
    size,
    label = 'Achievement badge',
    tier,
    animate = false,
    delay = 0,
    className,
}: AchievementBadgeProps) {
    const classes = RARITY_CLASSES[rarity];
    const big = Math.round(size * 0.28);
    const small = Math.round(size * 0.1);
    const Glyph = BADGE_ICONS[rarity === 'hidden' ? 'lock' : icon];

    return (
        <Animated.View
            entering={animate ? burstIn(delay) : undefined}
            role="img"
            aria-label={`${label}, ${rarity}`}
            className={cn('items-center justify-center', classes.box, className)}
            style={{
                width: size,
                height: size,
                borderWidth: Math.max(2, Math.round(size / 32)),
                ...badgeCorners(big, small),
            }}
        >
            {RINGLESS.includes(rarity) ? null : (
                <AchievementBadgeRing rarity={rarity} size={size} big={big} small={small} />
            )}
            <Icon
                as={Glyph}
                size={Math.round(size * 0.44)}
                strokeWidth={BADGE_ICON_STROKE}
                className={classes.icon}
            />
            {tier ? <AchievementBadgeTier tier={tier} rarity={rarity} size={size} /> : null}
        </Animated.View>
    );
}

export type { AchievementBadgeProps };
export { AchievementBadge };
