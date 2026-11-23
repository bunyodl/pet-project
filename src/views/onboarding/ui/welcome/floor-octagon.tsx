import { View } from 'react-native';
import Svg, { Polygon } from 'react-native-svg';

import {
    BRAND_BLUE,
    WHITE,
} from '@/views/onboarding/config/shared/onboarding-style';
import { FLOOR } from '@/views/onboarding/config/welcome/welcome-scene';

const TRANSFORM = [{ perspective: FLOOR.perspective }, { rotateX: FLOOR.tilt }];

export function FloorOctagon() {
    return (
        <View
            className="absolute inset-x-[50px] top-[214px]"
            style={{ height: FLOOR.height, transform: TRANSFORM }}
        >
            <Svg
                width={FLOOR.width}
                height={FLOOR.height}
                viewBox={FLOOR.viewBox}
                preserveAspectRatio="none"
            >
                <Polygon
                    points={FLOOR.outer}
                    fill={BRAND_BLUE}
                    fillOpacity={0.1}
                    stroke={BRAND_BLUE}
                    strokeWidth={3}
                />
                <Polygon
                    points={FLOOR.inner}
                    fill="none"
                    stroke={WHITE}
                    strokeOpacity={0.18}
                    strokeWidth={2}
                />
            </Svg>
        </View>
    );
}
