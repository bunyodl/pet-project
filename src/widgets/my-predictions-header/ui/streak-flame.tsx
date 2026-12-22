import { Flame } from 'lucide-react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';

import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';
import { Icon } from '@/shared/ui/icon';

import { FLAME_PULSE } from '../config/my-predictions-header-config';

export function StreakFlame() {
    const progress = useLoopAnimation({
        from: 0,
        to: 1,
        duration: FLAME_PULSE.halfCycleMs,
        easing: Easing.inOut(Easing.ease),
    });
    const style = useAnimatedStyle(() => ({
        transform: [
            { scale: 1 + FLAME_PULSE.scale * progress.get() },
            { rotate: `${FLAME_PULSE.rotateDeg * progress.get()}deg` },
        ],
    }));

    return (
        <Animated.View style={style}>
            <Icon
                as={Flame}
                className="text-chart-1 size-3.5"
                strokeWidth={2.2}
            />
        </Animated.View>
    );
}
