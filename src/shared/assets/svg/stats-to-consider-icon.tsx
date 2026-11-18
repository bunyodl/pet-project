import Svg, { Path } from 'react-native-svg';

import { type SvgAssetProps, svgAssetProps } from './types';

export function StatsToConsiderIcon(props: SvgAssetProps) {
    return (
        <Svg {...svgAssetProps(props, 24, 24)} fill="none">
            <Path
                d="M3 3V19C3 19.5304 3.21071 20.0391 3.58579 20.4142C3.96086 20.7893 4.46957 21 5 21H21"
                stroke="#3277FF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d="M7 16H15"
                stroke="#3277FF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d="M7 11H19"
                stroke="#3277FF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d="M7 6H10"
                stroke="#3277FF"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    );
}
