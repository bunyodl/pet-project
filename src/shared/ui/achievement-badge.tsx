import Animated, { Easing, Keyframe, ReduceMotion } from 'react-native-reanimated';

import { cn } from '@/shared/lib/class-names/cn';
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

const BURST_MS = 800;
const BURST_EASING = Easing.bezier(0.2, 0.9, 0.3, 1.25);
const ICON_STROKE = 1.9;

function burstIn(delay: number) {
    return new Keyframe({
        0: { opacity: 0, transform: [{ scale: 0.2 }] },
        55: {
            opacity: 1,
            transform: [{ scale: 1.15 }],
            easing: BURST_EASING,
        },
        100: { transform: [{ scale: 1 }], easing: BURST_EASING },
    })
        .duration(BURST_MS)
        .delay(delay)
        .reduceMotion(ReduceMotion.System);
}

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
                strokeWidth={ICON_STROKE}
                className={classes.icon}
            />
            {tier ? <AchievementBadgeTier tier={tier} rarity={rarity} size={size} /> : null}
        </Animated.View>
    );
}

export type { AchievementBadgeProps };
export { AchievementBadge };
