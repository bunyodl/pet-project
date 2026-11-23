import Svg, { Defs, Ellipse, RadialGradient, Stop } from 'react-native-svg';

import { BRAND_BLUE } from '@/views/onboarding/config/shared/onboarding-style';
import { GLOW } from '@/views/onboarding/config/welcome/welcome-scene';

const GRADIENT_ID = 'welcome-floor-glow';

export function FloorGlow() {
    const { width, height, opacity } = GLOW;

    return (
        <Svg
            width={width}
            height={height}
            className="absolute top-[254px] left-1/2 -ml-[110px]"
        >
            <Defs>
                <RadialGradient
                    id={GRADIENT_ID}
                    cx="50%"
                    cy="50%"
                    rx="50%"
                    ry="50%"
                >
                    <Stop
                        offset="0"
                        stopColor={BRAND_BLUE}
                        stopOpacity={opacity}
                    />
                    <Stop offset="1" stopColor={BRAND_BLUE} stopOpacity={0} />
                </RadialGradient>
            </Defs>
            <Ellipse
                cx={width / 2}
                cy={height / 2}
                rx={width / 2}
                ry={height / 2}
                fill={`url(#${GRADIENT_ID})`}
            />
        </Svg>
    );
}
