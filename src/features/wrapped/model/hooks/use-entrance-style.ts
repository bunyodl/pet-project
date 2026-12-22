import { use } from 'react';
import { useAnimatedStyle } from 'react-native-reanimated';

import { SLIDE_SECONDS } from '../../config/wrapped-timeline';
import { entranceStyle } from '../../lib/entrance-worklet';
import type { EntranceKind } from '../../types/wrapped-slide.type';
import { SlideTimelineContext } from '../slide-timeline-context';

export function useEntranceStyle(kind: EntranceKind, delay: number) {
    const t = use(SlideTimelineContext);

    return useAnimatedStyle(() =>
        entranceStyle(kind, t ? t.get() : SLIDE_SECONDS, delay),
    );
}
