import type { ReactNode } from 'react';
import { View } from 'react-native';

import { DismissButton } from './dismiss-button';
import { OutlineButton } from './outline-button';

type AuthGatePredictActionsProps = {
    signUpLabel: string;
    signInLabel: string;
    dismissLabel: string;
    onSignUp?: () => void;
    onSignIn?: () => void;
    onDismiss: () => void;
    socialSignIn?: ReactNode;
};

export function AuthGatePredictActions({
    signUpLabel,
    signInLabel,
    dismissLabel,
    onSignUp,
    onSignIn,
    onDismiss,
    socialSignIn,
}: AuthGatePredictActionsProps) {
    return (
        <View className="gap-2.5">
            {socialSignIn}
            <View className="flex-row gap-2.5">
                {onSignIn ? (
                    <OutlineButton
                        label={signInLabel}
                        className="flex-1"
                        onPress={onSignIn}
                    />
                ) : null}
                {onSignUp ? (
                    <OutlineButton
                        label={signUpLabel}
                        className="flex-1"
                        onPress={onSignUp}
                    />
                ) : null}
            </View>
            <DismissButton label={dismissLabel} onPress={onDismiss} />
        </View>
    );
}
