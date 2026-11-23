import { useState } from 'react';
import { View } from 'react-native';
import Animated, {
    FadeIn,
    FadeOut,
    ReduceMotion,
} from 'react-native-reanimated';

import { motion } from '@/shared/config/motion';

import { ForgotPasswordForm } from './forgot-password-form';
import { LinkSent } from './link-sent';

const FADE_IN = FadeIn.duration(motion.fast).reduceMotion(ReduceMotion.System);
const FADE_OUT = FadeOut.duration(motion.fast).reduceMotion(
    ReduceMotion.System,
);

export function ForgotPasswordFlow() {
    const [email, setEmail] = useState('');
    const [sentTo, setSentTo] = useState<string | null>(null);

    return (
        <View className="flex-1">
            {sentTo === null ? (
                <Animated.View
                    key="form"
                    entering={FADE_IN}
                    exiting={FADE_OUT}
                    className="absolute inset-0"
                >
                    <ForgotPasswordForm
                        email={email}
                        onEmailChange={setEmail}
                        onSent={setSentTo}
                    />
                </Animated.View>
            ) : (
                <Animated.View
                    key="sent"
                    entering={FADE_IN}
                    exiting={FADE_OUT}
                    className="absolute inset-0"
                >
                    <LinkSent email={sentTo} onResend={() => setSentTo(null)} />
                </Animated.View>
            )}
        </View>
    );
}
