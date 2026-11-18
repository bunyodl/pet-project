import Svg, { Path } from 'react-native-svg';

import { type SvgAssetProps, svgAssetProps } from './types';

export function WatchStreamIcon(props: SvgAssetProps) {
    return (
        <Svg {...svgAssetProps(props, 18, 18)} fill="none">
            <Path
                d="M15.1665 7.28617C16.4191 8.00171 16.4191 9.80781 15.1665 10.5234L7.28868 15.0235C6.04598 15.7334 4.5 14.8361 4.5 13.4049L4.5 4.40462C4.5 2.97346 6.04599 2.07614 7.28868 2.78602L15.1665 7.28617Z"
                fill="white"
            />
        </Svg>
    );
}
