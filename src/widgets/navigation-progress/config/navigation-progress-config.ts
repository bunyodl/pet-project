import { Easing, ReduceMotion } from 'react-native-reanimated';

export const START = 0.08;
export const TIMING = {
    duration: 200,
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    reduceMotion: ReduceMotion.System,
};
