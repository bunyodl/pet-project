import Svg, { Circle, Ellipse, G, Mask } from 'react-native-svg';

import { type SvgAssetProps, svgAssetProps } from './types';

export function BlankCommunityAvatar(props: SvgAssetProps) {
    return (
        <Svg {...svgAssetProps(props, 26, 26)} fill="none">
            <Mask
                id="mask0_5973_9433"
                maskType="alpha"
                maskUnits="userSpaceOnUse"
                x="0"
                y="0"
                width="26"
                height="26"
            >
                <Circle cx="13" cy="13" r="13" fill="#D7DFF0" />
            </Mask>
            <G mask="url(#mask0_5973_9433)">
                <Circle cx="13" cy="13" r="13" fill="#D7DFF0" />
                <Circle cx="12.7587" cy="9.38869" r="5.05556" fill="white" />
                <Ellipse
                    cx="12.7572"
                    cy="27.4444"
                    rx="11.7963"
                    ry="12.037"
                    fill="white"
                />
            </G>
        </Svg>
    );
}
