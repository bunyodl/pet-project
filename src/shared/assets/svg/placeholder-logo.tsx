import Svg, { Path } from 'react-native-svg';

import { type SvgAssetProps, svgAssetProps } from './types';

export function PlaceholderLogo(props: SvgAssetProps) {
    return (
        <Svg {...svgAssetProps(props, 24, 24)} fill="none">
            <Path
                d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <Path
                d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
                stroke="black"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </Svg>
    );
}
