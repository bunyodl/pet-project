import { useId } from 'react';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

export function WrappedGlow({ size }: { size: number }) {
    const gradientId = `wrapped-glow-${useId().replace(/\W/g, '')}`;
    const primary = useCSSVariable('--color-primary');
    const color = typeof primary === 'string' ? primary : undefined;
    const radius = size / 2;

    return (
        <Svg aria-hidden width={size} height={size}>
            <Defs>
                <RadialGradient id={gradientId} cx="50%" cy="50%" r="50%">
                    <Stop offset="0" stopColor={color} stopOpacity={1} />
                    <Stop offset="1" stopColor={color} stopOpacity={0} />
                </RadialGradient>
            </Defs>
            <Circle
                cx={radius}
                cy={radius}
                r={radius}
                fill={`url(#${gradientId})`}
            />
        </Svg>
    );
}
