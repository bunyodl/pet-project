import type { SharedValue } from 'react-native-reanimated';

export interface LaunchValues {
    dashOffset: SharedValue<number>;
    fillOpacity: SharedValue<number>;
    dropY: SharedValue<number>;
    dropScale: SharedValue<number>;
    zoomScale: SharedValue<number>;
    zoomOpacity: SharedValue<number>;
    coverOpacity: SharedValue<number>;
}
