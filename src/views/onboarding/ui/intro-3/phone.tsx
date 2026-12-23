import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { SCREEN_MOTION } from '@/views/onboarding/config/intro-3/crowd-motion';
import { PHONE_SCREEN_COLOR } from '@/views/onboarding/config/intro-3/crowd-rows';
import type { CrowdPhone } from '@/views/onboarding/model/intro-3/build-crowd';

interface PhoneProps {
    phone: CrowdPhone;
    color: string;
    animated: boolean;
}

const ARM_TILT = '14deg';
const DEVICE_TILT = '10deg';
const RAISED = 0.3;
const PHONE_RADIUS = 4;
const SCREEN_RADIUS = 2;

export function Phone({ phone, color, animated }: PhoneProps) {
    return (
        <>
            <View
                className="absolute"
                style={{
                    ...phone.arm,
                    borderRadius: PHONE_RADIUS,
                    backgroundColor: color,
                    transform: [{ rotate: ARM_TILT }],
                    transformOrigin: '50% 100%',
                }}
            />
            <View
                className="absolute p-0.5"
                style={{
                    ...phone.device,
                    borderRadius: PHONE_RADIUS,
                    backgroundColor: color,
                    transform: [{ rotate: DEVICE_TILT }],
                }}
            >
                <Animated.View
                    className="flex-1"
                    style={[
                        {
                            backgroundColor: PHONE_SCREEN_COLOR,
                            borderRadius: SCREEN_RADIUS,
                            opacity: RAISED,
                        },
                        animated ? SCREEN_MOTION[phone.variant] : undefined,
                    ]}
                />
            </View>
        </>
    );
}
