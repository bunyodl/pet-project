import { useEffect } from 'react';
import {
    useAnimatedProps,
    useAnimatedStyle,
    useReducedMotion,
    useSharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import {
    REDUCED_MOTION_HOLD_MS,
    tracks,
} from '@/views/launch/config/launch-motion';
import { playTrack, startValue } from '@/views/launch/lib/keyframe-track';

const REDUCED_BASE = { dashOffset: 0, fillOpacity: 1 };

export function useLaunchMotion(onDone: () => void) {
    const reduced = useReducedMotion();
    const dashOffset = useSharedValue(
        reduced ? REDUCED_BASE.dashOffset : startValue(tracks.dashOffset),
    );
    const fillOpacity = useSharedValue(
        reduced ? REDUCED_BASE.fillOpacity : startValue(tracks.fillOpacity),
    );
    const dropY = useSharedValue(startValue(tracks.dropY));
    const dropScale = useSharedValue(startValue(tracks.dropScale));
    const zoomScale = useSharedValue(startValue(tracks.zoomScale));
    const zoomOpacity = useSharedValue(startValue(tracks.zoomOpacity));
    const coverOpacity = useSharedValue(startValue(tracks.coverOpacity));

    useEffect(() => {
        if (reduced) {
            const timer = setTimeout(onDone, REDUCED_MOTION_HOLD_MS);
            return () => clearTimeout(timer);
        }
        dashOffset.value = playTrack(tracks.dashOffset);
        fillOpacity.value = playTrack(tracks.fillOpacity);
        dropY.value = playTrack(tracks.dropY);
        dropScale.value = playTrack(tracks.dropScale);
        zoomScale.value = playTrack(tracks.zoomScale);
        coverOpacity.value = playTrack(tracks.coverOpacity);
        zoomOpacity.value = playTrack(tracks.zoomOpacity, () => {
            'worklet';
            scheduleOnRN(onDone);
        });
    }, [
        reduced,
        onDone,
        dashOffset,
        fillOpacity,
        dropY,
        dropScale,
        zoomScale,
        zoomOpacity,
        coverOpacity,
    ]);

    return {
        coverStyle: useAnimatedStyle(() => ({ opacity: coverOpacity.value })),
        zoomStyle: useAnimatedStyle(() => ({
            opacity: zoomOpacity.value,
            transform: [{ scale: zoomScale.value }],
        })),
        dropStyle: useAnimatedStyle(() => ({
            transform: [
                { translateY: dropY.value },
                { scale: dropScale.value },
            ],
        })),
        fillProps: useAnimatedProps(() => ({ opacity: fillOpacity.value })),
        outlineProps: useAnimatedProps(() => ({
            strokeDashoffset: dashOffset.value,
        })),
    };
}
