import { useEffect } from 'react';
import {
    cancelAnimation,
    type SharedValue,
    useAnimatedProps,
    useReducedMotion,
    useSharedValue,
    withDelay,
    withRepeat,
    withTiming,
} from 'react-native-reanimated';

import {
    DASH_LENGTH,
    DRAW,
    drawEase,
    easeOut,
    FADE,
    RING_RADIUS,
    RIPPLE,
} from '@/views/onboarding/intro-1/config/intro-1-motion';

function useRippleProps(progress: SharedValue<number>, strokeWidth: number) {
    return useAnimatedProps(() => {
        const scale =
            RIPPLE.scaleFrom +
            (RIPPLE.scaleTo - RIPPLE.scaleFrom) * progress.get();
        return {
            r: RING_RADIUS * scale,
            strokeWidth: strokeWidth * scale,
            opacity: RIPPLE.opacityFrom * (1 - progress.get()),
        };
    });
}

function useDrawProps(progress: SharedValue<number>) {
    return useAnimatedProps(() => ({
        strokeDashoffset: DASH_LENGTH * (1 - progress.get()),
    }));
}

export function useOctagonFloor() {
    const reduced = useReducedMotion();
    const start = reduced ? 1 : 0;
    const blueRipple = useSharedValue(start);
    const whiteRipple = useSharedValue(start);
    const outerDraw = useSharedValue(start);
    const innerDraw = useSharedValue(start);
    const fade = useSharedValue(start);

    useEffect(() => {
        if (reduced) return;
        const ripple = (delay: number) =>
            withDelay(
                delay,
                withRepeat(
                    withTiming(1, {
                        duration: RIPPLE.durationMs,
                        easing: easeOut,
                    }),
                    -1,
                ),
            );
        const draw = (delay: number) =>
            withDelay(
                delay,
                withTiming(1, { duration: DRAW.durationMs, easing: drawEase }),
            );
        blueRipple.set(ripple(RIPPLE.blueDelayMs));
        whiteRipple.set(ripple(RIPPLE.whiteDelayMs));
        outerDraw.set(draw(0));
        innerDraw.set(draw(DRAW.innerDelayMs));
        fade.set(
            withDelay(
                FADE.delayMs,
                withTiming(1, { duration: FADE.durationMs, easing: easeOut }),
            ),
        );
        return () => {
            for (const value of [
                blueRipple,
                whiteRipple,
                outerDraw,
                innerDraw,
                fade,
            ]) {
                cancelAnimation(value);
            }
        };
    }, [reduced, blueRipple, whiteRipple, outerDraw, innerDraw, fade]);

    return {
        blueRippleProps: useRippleProps(blueRipple, 2),
        whiteRippleProps: useRippleProps(whiteRipple, 1.5),
        outerProps: useDrawProps(outerDraw),
        innerProps: useDrawProps(innerDraw),
        fadeProps: useAnimatedProps(() => ({ opacity: fade.get() })),
    };
}
