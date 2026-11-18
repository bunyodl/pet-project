import Svg, { ClipPath, Defs, G, Path, Rect } from 'react-native-svg';

import { type SvgAssetProps, svgAssetProps } from './types';

export function SocialX(props: SvgAssetProps) {
    return (
        <Svg {...svgAssetProps(props, 36, 37)} fill="none">
            <G clipPath="url(#clip0_3649_1528)">
                <Path
                    d="M2.06374 3.98193L14.0367 19.9906L1.98828 33.0064H4.7001L15.2487 21.6106L23.7713 33.0064H32.9991L20.3523 16.0974L31.567 3.98193H28.8551L19.1408 14.4769L11.2915 3.98193H2.06374ZM6.05159 5.97924H10.2908L29.0107 31.0091H24.7715L6.05159 5.97924Z"
                    fill="black"
                />
            </G>
            <Defs>
                <ClipPath id="clip0_3649_1528">
                    <Rect width="36" height="37" fill="white" />
                </ClipPath>
            </Defs>
        </Svg>
    );
}
