import Flame from 'lucide-react-native/icons/flame';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import { useCSSVariable } from 'uniwind';

import { easing, motion } from '@/shared/config/motion';
import { useLoopAnimation } from '@/shared/hooks/use-loop-animation';
import { Icon } from '@/shared/ui/icon';

const SHINE_LOW_OPACITY = 0.5;
const FLAME_SIZE = 26;

export function StreakFlame() {
    const onDark = useCSSVariable('--color-on-dark');
    const color = typeof onDark === 'string' ? onDark : undefined;
    const opacity = useLoopAnimation({
        from: 1,
        to: SHINE_LOW_OPACITY,
        duration: motion.pulse / 2,
        easing: easing.pulse,
    });
    const shine = useAnimatedStyle(() => ({ opacity: opacity.get() }));

    return (
        <Animated.View
            aria-hidden
            style={shine}
            className="bg-live size-13 items-center justify-center rounded-lg"
        >
            <Icon as={Flame} size={FLAME_SIZE} color={color} fill={color} />
        </Animated.View>
    );
}
