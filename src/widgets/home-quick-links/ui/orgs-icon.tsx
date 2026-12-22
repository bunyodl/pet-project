import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '@/shared/ui/icons/types';

export function OrgsIcon({
    size = 24,
    color,
    strokeWidth,
    ...props
}: IconProps) {
    return (
        <Svg
            width={size}
            height={size}
            viewBox="0 0 24 24"
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            {...props}
        >
            <Path d="M3 21h18M5 21V8l7-5 7 5v13M9 21v-6h6v6" />
        </Svg>
    );
}
