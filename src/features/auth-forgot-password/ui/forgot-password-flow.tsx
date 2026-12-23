import { useState } from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';

import { FADE_IN, FADE_OUT } from '../config/flow-fade';
import { ForgotPasswordForm } from './forgot-password-form';
import { LinkSent } from './link-sent';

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
                    <ForgotPasswordForm email={email} onEmailChange={setEmail} onSent={setSentTo} />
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
