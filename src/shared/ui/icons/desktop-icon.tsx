import Svg, { Path } from 'react-native-svg';

import type { IconProps } from './types';

export function DesktopIcon({ size = 26, color, ...props }: IconProps) {
    return (
        <Svg
            width={size}
            height={size}
            viewBox="0 0 26 26"
            fill="none"
            color={color}
            {...props}
        >
            <Path
                d="M10 19.6667L9 23.6667L7.66667 25H18.3333L17 23.6667L16 19.6667H10ZM1 14.3333H25H1ZM3.66667 19.6667H22.3333C23.0406 19.6667 23.7189 19.3857 24.219 18.8856C24.719 18.3855 25 17.7072 25 17V3.66667C25 2.95942 24.719 2.28115 24.219 1.78105C23.7189 1.28095 23.0406 1 22.3333 1H3.66667C2.95942 1 2.28115 1.28095 1.78105 1.78105C1.28095 2.28115 1 2.95942 1 3.66667V17C1 17.7072 1.28095 18.3855 1.78105 18.8856C2.28115 19.3857 2.95942 19.6667 3.66667 19.6667Z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    );
}
