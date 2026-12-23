import { View } from 'react-native';
import Svg, { Line } from 'react-native-svg';
import { useCSSVariable } from 'uniwind';

import { DASH, STROKE_OPACITY, STROKE_WIDTH } from '@/views/two-factor/open-app/config/open-app';

export function DashedConnector() {
    const stroke = String(useCSSVariable('--color-on-dark'));

    return (
        <View aria-hidden className="h-0.5 flex-1">
            <Svg width="100%" height={STROKE_WIDTH}>
                <Line
                    x1={0}
                    y1={STROKE_WIDTH / 2}
                    x2="100%"
                    y2={STROKE_WIDTH / 2}
                    stroke={stroke}
                    strokeOpacity={STROKE_OPACITY}
                    strokeWidth={STROKE_WIDTH}
                    strokeDasharray={DASH}
                />
            </Svg>
        </View>
    );
}
