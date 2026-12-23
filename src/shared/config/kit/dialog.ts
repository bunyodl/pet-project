import { FadeIn, FadeOut, Keyframe, ReduceMotion } from 'react-native-reanimated';

export const dialogContentEntering = new Keyframe({
    0: { opacity: 0, transform: [{ scale: 0.95 }] },
    100: { opacity: 1, transform: [{ scale: 1 }] },
})
    .duration(200)
    .reduceMotion(ReduceMotion.System);

export const backdropIn = FadeIn.duration(200).reduceMotion(ReduceMotion.System);
export const backdropOut = FadeOut.duration(150).reduceMotion(ReduceMotion.System);
