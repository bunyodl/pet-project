import Svg, { Path } from 'react-native-svg';

import { type SvgAssetProps, svgAssetProps } from './types';

export function SocialFacebook(props: SvgAssetProps) {
    return (
        <Svg {...svgAssetProps(props, 37, 37)} fill="none">
            <Path
                d="M23.3071 8.20163H26.2054V3.29913C24.8021 3.15321 23.3921 3.08116 21.9812 3.0833C17.7879 3.0833 14.9204 5.64246 14.9204 10.3291V14.3683H10.1875V19.8566H14.9204V33.9166H20.5937V19.8566H25.3112L26.0204 14.3683H20.5937V10.8687C20.5937 9.24997 21.0254 8.20163 23.3071 8.20163Z"
                fill="black"
            />
        </Svg>
    );
}
