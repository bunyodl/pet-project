import Svg, { Path, Rect } from 'react-native-svg';

import type { IconProps } from './types';

export function EmptyPicksIcon({ size = 37, color, ...props }: IconProps) {
    return (
        <Svg
            width={size}
            height={(size * 39) / 37}
            viewBox="0 0 37 39"
            fill="none"
            color={color}
            aria-hidden
            {...props}
        >
            <Rect
                x="0.869565"
                y="1.47009"
                width="15.5913"
                height="15.5913"
                rx="7.79564"
                fill="white"
                stroke="currentColor"
                strokeWidth="1.73913"
            />
            <Rect
                x="21.7953"
                y="22.3966"
                width="13.2084"
                height="13.2084"
                rx="2.6087"
                fill="white"
                stroke="currentColor"
                strokeWidth="1.73913"
            />
            <Path
                d="M27.5951 1.10257C28.1332 0.791903 28.7962 0.791903 29.3343 1.10257L34.9867 4.36599C35.5248 4.67665 35.8562 5.25079 35.8562 5.87212V12.399C35.8562 13.0203 35.5248 13.5944 34.9867 13.9051L29.3343 17.1685C28.7962 17.4792 28.1332 17.4792 27.5951 17.1685L21.9427 13.9051C21.4046 13.5944 21.0732 13.0203 21.0732 12.399V5.87212C21.0732 5.25079 21.4046 4.67665 21.9427 4.36599L27.5951 1.10257Z"
                fill="white"
                stroke="currentColor"
                strokeWidth="1.73913"
            />
            <Path
                d="M8.66154 21.0325C9.19963 20.7218 9.86258 20.7218 10.4007 21.0325L16.0531 24.2959C16.5912 24.6066 16.9226 25.1807 16.9226 25.8021V32.3289C16.9226 32.9502 16.5912 33.5244 16.0531 33.835L10.4007 37.0984C9.86258 37.4091 9.19963 37.4091 8.66154 37.0984L3.00913 33.835C2.47105 33.5244 2.13957 32.9502 2.13957 32.3289V25.8021C2.13957 25.1807 2.47105 24.6066 3.00913 24.2959L8.66154 21.0325Z"
                fill="white"
                stroke="currentColor"
                strokeWidth="1.73913"
            />
        </Svg>
    );
}
