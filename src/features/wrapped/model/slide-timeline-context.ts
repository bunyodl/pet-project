import { createContext } from 'react';
import type { SharedValue } from 'react-native-reanimated';

export const SlideTimelineContext = createContext<SharedValue<number> | null>(
    null,
);
