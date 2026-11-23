import { View } from 'react-native';

import { Button } from '@/shared/ui/button';

import { DismissButton } from './dismiss-button';
import { OutlineButton } from './outline-button';

type AuthGateActionsProps = {
    signUpLabel: string;
    signInLabel: string;
    dismissLabel: string;
    onSignUp?: () => void;
    onSignIn?: () => void;
    onDismiss: () => void;
};

export function AuthGateActions({
    signUpLabel,
    signInLabel,
    dismissLabel,
    onSignUp,
    onSignIn,
    onDismiss,
}: AuthGateActionsProps) {
    return (
        <View className="gap-2.5">
            {onSignUp ? (
                <Button size="cta" onPress={onSignUp}>
                    {signUpLabel}
                </Button>
            ) : null}
            {onSignIn ? (
                <OutlineButton label={signInLabel} onPress={onSignIn} />
            ) : null}
            <DismissButton label={dismissLabel} onPress={onDismiss} />
        </View>
    );
}
