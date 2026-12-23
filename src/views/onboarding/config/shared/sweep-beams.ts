export const BEAM_ORIGIN = '50% 0%';
export const TIP_START = 0.46;
export const TIP_END = 0.54;

export const sweep = ({ fromDeg, toDeg }: { fromDeg: number; toDeg: number }, durationMs: number) =>
    ({
        animationName: {
            '0%': { transform: [{ rotate: `${fromDeg}deg` }] },
            '50%': { transform: [{ rotate: `${toDeg}deg` }] },
            '100%': { transform: [{ rotate: `${fromDeg}deg` }] },
        },
        animationDuration: durationMs,
        animationTimingFunction: 'ease-in-out',
        animationIterationCount: 'infinite',
    }) as const;
