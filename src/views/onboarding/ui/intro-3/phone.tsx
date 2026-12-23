import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { SCREEN_MOTION } from '@/views/onboarding/config/intro-3/crowd-motion';
import { PHONE_SCREEN_COLOR, PHONE_SHAPE } from '@/views/onboarding/config/intro-3/crowd-rows';
import type { CrowdPhone } from '@/views/onboarding/model/intro-3/build-crowd';

interface PhoneProps {
    phone: CrowdPhone;
    color: string;
    animated: boolean;
}

export function Phone({ phone, color, animated }: PhoneProps) {
    return (
        <>
            <View
                className="absolute"
                style={{
                    ...phone.arm,
                    borderRadius: PHONE_SHAPE.radius,
                    backgroundColor: color,
                    transform: [{ rotate: PHONE_SHAPE.armTilt }],
                    transformOrigin: '50% 100%',
                }}
            />
            <View
                className="absolute p-0.5"
                style={{
                    ...phone.device,
                    borderRadius: PHONE_SHAPE.radius,
                    backgroundColor: color,
                    transform: [{ rotate: PHONE_SHAPE.deviceTilt }],
                }}
            >
                <Animated.View
                    className="flex-1"
                    style={[
                        {
                            backgroundColor: PHONE_SCREEN_COLOR,
                            borderRadius: PHONE_SHAPE.screenRadius,
                            opacity: PHONE_SHAPE.screenOpacity,
                        },
                        animated ? SCREEN_MOTION[phone.variant] : undefined,
                    ]}
                />
            </View>
        </>
    );
}
