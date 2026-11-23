import Animated, {
    type CSSAnimationProperties,
    useReducedMotion,
} from 'react-native-reanimated';

export type FlashDot = {
    x: number;
    y: number;
    size: number;
    delayMs: number;
};

type FlashDotsProps = {
    dots: readonly FlashDot[];
    glow: string;
    motion: CSSAnimationProperties;
};

export function FlashDots({ dots, glow, motion }: FlashDotsProps) {
    const reduced = useReducedMotion();
    if (reduced) return null;

    return dots.map(({ x, y, size, delayMs }) => (
        <Animated.View
            key={`${x}-${y}`}
            aria-hidden
            className="bg-on-dark absolute rounded-full"
            style={[
                {
                    left: x,
                    top: y,
                    width: size,
                    height: size,
                    opacity: 0,
                    boxShadow: glow,
                },
                { ...motion, animationDelay: delayMs },
            ]}
        />
    ));
}
