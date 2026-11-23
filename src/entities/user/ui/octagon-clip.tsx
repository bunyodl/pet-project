import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

// Web's octagon (corners cut at 30%) equals the square cut by a square of
// side 0.7 × √2 × S turned 45° about the centre. React Native has no
// clip-path, so two `overflow-hidden` views do the cut.
const DIAMOND_RATIO = 0.7 * Math.SQRT2;

interface OctagonClipProps {
    size: number;
    inset: number;
    className: string;
    children?: ReactNode;
}

export function OctagonClip({
    size,
    inset,
    className,
    children,
}: OctagonClipProps) {
    const diamond = size * DIAMOND_RATIO;
    const diamondOffset = (size - diamond) / 2;

    return (
        <View
            className="absolute overflow-hidden"
            style={{ top: inset, left: inset, width: size, height: size }}
        >
            <View
                className="absolute overflow-hidden"
                style={{
                    top: diamondOffset,
                    left: diamondOffset,
                    width: diamond,
                    height: diamond,
                    transform: [{ rotate: '45deg' }],
                }}
            >
                <View
                    className={cn(
                        'absolute items-center justify-center',
                        className,
                    )}
                    style={{
                        top: -diamondOffset,
                        left: -diamondOffset,
                        width: size,
                        height: size,
                        transform: [{ rotate: '-45deg' }],
                    }}
                >
                    {children}
                </View>
            </View>
        </View>
    );
}
