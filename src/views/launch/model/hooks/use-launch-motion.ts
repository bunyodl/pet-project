import { useEffect } from 'react';
import { useReducedMotion } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { REDUCED_MOTION_HOLD_MS, tracks } from '@/views/launch/config/launch-motion';
import { playTrack } from '@/views/launch/lib/keyframe-track';
import { useLaunchStyles } from '@/views/launch/model/hooks/use-launch-styles';
import { useLaunchValues } from '@/views/launch/model/hooks/use-launch-values';

export function useLaunchMotion(onDone: () => void) {
    const reduced = useReducedMotion();
    const values = useLaunchValues(reduced);
    const { dashOffset, fillOpacity, dropY, dropScale, zoomScale, zoomOpacity, coverOpacity } =
        values;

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

    return useLaunchStyles(values);
}
