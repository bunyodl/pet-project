import { View } from 'react-native';
import Animated, {
    Easing,
    Keyframe,
    ReduceMotion,
} from 'react-native-reanimated';

import { cn } from '@/shared/lib/class-names/cn';
import {
    BADGE_ICONS,
    type BadgeIconName,
    RARITY_CLASSES,
    type Rarity,
    RINGLESS,
    SOLID_RING,
} from '@/shared/ui/achievement-badge-palette';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

const BURST_MS = 800;
const BURST_EASING = Easing.bezier(0.2, 0.9, 0.3, 1.25);
const ICON_STROKE = 1.9;
const RING_OPACITY = 0.45;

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

function corners(big: number, small: number) {
    return {
        borderTopLeftRadius: big,
        borderTopRightRadius: small,
        borderBottomRightRadius: big,
        borderBottomLeftRadius: small,
    };
}

type AchievementBadgeProps = {
    icon: BadgeIconName;
    rarity: Rarity;
    size: number;
    label?: string;
    tier?: string;
    animate?: boolean;
    delay?: number;
    className?: string;
};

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
    const chip = Math.round(size * 0.3);
    const Glyph = BADGE_ICONS[rarity === 'hidden' ? 'lock' : icon];

    return (
        <Animated.View
            entering={animate ? burstIn(delay) : undefined}
            role="img"
            aria-label={`${label}, ${rarity}`}
            className={cn(
                'items-center justify-center',
                classes.box,
                className,
            )}
            style={{
                width: size,
                height: size,
                borderWidth: Math.max(2, Math.round(size / 32)),
                ...corners(big, small),
            }}
        >
            {RINGLESS.includes(rarity) ? null : (
                <View
                    aria-hidden
                    className={cn('absolute', classes.ring)}
                    style={{
                        inset: Math.round(size * 0.08),
                        borderWidth: 1,
                        borderStyle: SOLID_RING.includes(rarity)
                            ? 'solid'
                            : 'dashed',
                        opacity: RING_OPACITY,
                        ...corners(
                            Math.round(big * 0.8),
                            Math.round(small * 0.8),
                        ),
                    }}
                />
            )}
            <Icon
                as={Glyph}
                size={Math.round(size * 0.44)}
                strokeWidth={ICON_STROKE}
                className={classes.icon}
            />
            {tier ? (
                <View
                    aria-hidden
                    className={cn(
                        'border-on-dark rounded-pill absolute -right-1 -bottom-1 items-center justify-center border-2 px-1',
                        classes.chip,
                    )}
                    style={{ minWidth: chip, height: chip }}
                >
                    <Text
                        className="text-on-dark font-bold"
                        style={{
                            fontSize: Math.round(size * 0.14),
                            lineHeight: Math.round(size * 0.18),
                        }}
                    >
                        {tier}
                    </Text>
                </View>
            ) : null}
        </Animated.View>
    );
}

export type { AchievementBadgeProps };
export { AchievementBadge };
