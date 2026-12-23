import { useSharedValue } from 'react-native-reanimated';

import { tracks } from '@/views/launch/config/launch-motion';
import { startValue } from '@/views/launch/lib/keyframe-track';
import type { LaunchValues } from '@/views/launch/types/launch-values.type';

const REDUCED_BASE = { dashOffset: 0, fillOpacity: 1 };

export function useLaunchValues(reduced: boolean): LaunchValues {
    return {
        dashOffset: useSharedValue(
            reduced ? REDUCED_BASE.dashOffset : startValue(tracks.dashOffset),
        ),
        fillOpacity: useSharedValue(
            reduced ? REDUCED_BASE.fillOpacity : startValue(tracks.fillOpacity),
        ),
        dropY: useSharedValue(startValue(tracks.dropY)),
        dropScale: useSharedValue(startValue(tracks.dropScale)),
        zoomScale: useSharedValue(startValue(tracks.zoomScale)),
        zoomOpacity: useSharedValue(startValue(tracks.zoomOpacity)),
        coverOpacity: useSharedValue(startValue(tracks.coverOpacity)),
    };
}
