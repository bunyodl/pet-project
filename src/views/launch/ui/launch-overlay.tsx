import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import {
    LOGO_COLOR,
    LOGO_HEIGHT,
    LOGO_WIDTH,
    OCTAGON_BOX,
} from '@/views/launch/config/launch-motion';
import { useLaunchMotion } from '@/views/launch/model/hooks/use-launch-motion';
import { LaunchOctagon } from '@/views/launch/ui/launch-octagon';

import { GreyballGlyph } from '@/shared/assets/svg/greyball-glyph';

export function LaunchOverlay({ onDone }: { onDone: () => void }) {
    const { coverStyle, zoomStyle, dropStyle, fillProps, outlineProps } =
        useLaunchMotion(onDone);

    return (
        <View className="absolute inset-0">
            <StatusBar style="light" />
            <Animated.View
                style={coverStyle}
                className="bg-navy absolute inset-0"
            />
            <Animated.View
                style={zoomStyle}
                className="absolute inset-0 items-center justify-center"
            >
                <View
                    style={{ width: OCTAGON_BOX, height: OCTAGON_BOX }}
                    className="items-center justify-center"
                >
                    <LaunchOctagon
                        fillProps={fillProps}
                        outlineProps={outlineProps}
                    />
                    <Animated.View style={dropStyle}>
                        <GreyballGlyph
                            width={LOGO_WIDTH}
                            height={LOGO_HEIGHT}
                            color={LOGO_COLOR}
                            aria-label="Greyball"
                            style={{ overflow: 'visible' }}
                        />
                    </Animated.View>
                </View>
            </Animated.View>
        </View>
    );
}
