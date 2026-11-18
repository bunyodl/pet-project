import Svg, {
    Defs,
    G,
    LinearGradient,
    Path,
    RadialGradient,
    Stop,
} from 'react-native-svg';

import { type SvgAssetProps, svgAssetProps } from './types';

export function TierBeginner(props: SvgAssetProps) {
    return (
        <Svg {...svgAssetProps(props, 120, 177)} fill="none">
            <Path
                d="M93.6856 113.354H25.8449L18.2537 145.431C17.1006 150.154 19.0224 155.172 22.5778 157.239L53.9997 174.852C57.6512 176.918 61.7832 176.918 65.4346 174.852L96.8566 157.239C100.508 155.172 102.334 150.154 101.181 145.431L93.5895 113.354H93.6856Z"
                fill="#F9A826"
            />
            <Path
                d="M84.8526 117.879H34.885L29.3117 141.494C28.4469 144.938 29.8883 148.677 32.5788 150.153L55.7369 163.142C58.4275 164.618 61.5024 164.618 64.1929 163.142L87.351 150.153C90.0416 148.677 91.3869 144.938 90.6181 141.494L85.0448 117.879H84.8526Z"
                fill="url(#paint0_linear_7248_554)"
            />
            <Path
                d="M59.8651 126.735C92.9276 126.735 119.73 99.2894 119.73 65.4336C119.73 31.5778 92.9276 4.13232 59.8651 4.13232C26.8025 4.13232 4.57764e-05 31.5778 4.57764e-05 65.4336C4.57764e-05 99.2894 26.8025 126.735 59.8651 126.735Z"
                fill="#FCCC0D"
            />
            <Path
                d="M59.8648 0C27.0015 0 0.288024 27.2559 0.0958405 60.9077C0.384115 94.5594 27.0015 121.717 59.9609 121.717C92.9203 121.717 119.538 94.5594 119.826 60.9077C119.538 27.2559 92.8242 0 59.8648 0Z"
                fill="url(#paint1_linear_7248_554)"
            />
            <Path
                d="M97.8212 67.5045C101.142 46.0349 86.8373 25.8737 65.8706 22.4733C44.904 19.0728 25.2152 33.7208 21.8944 55.1904C18.5736 76.66 32.8784 96.8212 53.845 100.222C74.8116 103.622 94.5005 88.9741 97.8212 67.5045Z"
                fill="url(#paint2_radial_7248_554)"
            />
            <G opacity="0.2" style={{ mixBlendMode: 'multiply' }}>
                <Path
                    d="M97.8212 67.5045C101.142 46.0349 86.8373 25.8737 65.8706 22.4733C44.904 19.0728 25.2152 33.7208 21.8944 55.1904C18.5736 76.66 32.8784 96.8212 53.845 100.222C74.8116 103.622 94.5005 88.9741 97.8212 67.5045Z"
                    fill="#FFAB2A"
                />
            </G>
            <G opacity="0.2" style={{ mixBlendMode: 'multiply' }}>
                <Path
                    d="M59.8656 26.8615C80.237 26.8615 96.9569 43.1954 98.2061 63.7603C98.2061 62.9732 98.2061 62.0876 98.2061 61.3004C98.2061 39.5547 81.0057 21.9417 59.7695 21.9417C38.5333 21.9417 21.5251 39.6531 21.5251 61.3004C21.5251 82.9477 21.5251 62.9732 21.5251 63.7603C22.7743 43.1954 39.4942 26.8615 59.8656 26.8615Z"
                    fill="#FFAB2A"
                />
            </G>
            <Defs>
                <LinearGradient
                    id="paint0_linear_7248_554"
                    gradientUnits="userSpaceOnUse"
                >
                    <Stop stopColor="#F7A602" />
                    <Stop offset="1" stopColor="#FDDA11" />
                </LinearGradient>
                <LinearGradient
                    id="paint1_linear_7248_554"
                    gradientUnits="userSpaceOnUse"
                >
                    <Stop stopColor="#FFE815" />
                    <Stop offset="1" stopColor="#F6A000" />
                </LinearGradient>
                <RadialGradient
                    id="paint2_radial_7248_554"
                    cx="0"
                    cy="0"
                    r="1"
                    gradientUnits="userSpaceOnUse"
                    gradientTransform="translate(60.1401 61.7062) scale(66.4953 68.0907)"
                >
                    <Stop stopColor="#FFE815" />
                    <Stop offset="0.1" stopColor="#FEE113" />
                    <Stop offset="0.4" stopColor="#F9BD08" />
                    <Stop offset="0.6" stopColor="#F6A702" />
                    <Stop offset="0.8" stopColor="#F6A000" />
                </RadialGradient>
            </Defs>
        </Svg>
    );
}
