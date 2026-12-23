import Animated from 'react-native-reanimated';

import { cn } from '@/shared/lib/class-names/cn';

import { CONFETTI_TOP, FALL } from '../config/unlock-motion';

interface ConfettiPieceProps {
    left: number;
    width: number;
    height: number;
    colorClass: string;
    durationMs: number;
    delayMs: number;
}

export function ConfettiPiece({
    left,
    width,
    height,
    colorClass,
    durationMs,
    delayMs,
}: ConfettiPieceProps) {
    return (
        <Animated.View
            aria-hidden
            pointerEvents="none"
            className={cn('absolute rounded-[2px] opacity-0', colorClass)}
            style={{
                top: CONFETTI_TOP,
                left,
                width,
                height,
                animationName: FALL,
                animationDuration: durationMs,
                animationDelay: delayMs,
                animationTimingFunction: 'linear',
                animationIterationCount: 'infinite',
            }}
        />
    );
}
