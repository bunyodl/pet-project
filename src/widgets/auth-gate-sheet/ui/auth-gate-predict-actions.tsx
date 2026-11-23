import { View } from 'react-native';

import {
    SocialSignInGroup,
    useSocialProviders,
} from '@/widgets/social-sign-in';

import { useGoogleSignIn } from '@/features/auth-google';

import { DismissButton, OutlineButton } from './auth-gate-buttons';

type AuthGatePredictActionsProps = {
    signUpLabel: string;
    signInLabel: string;
    dismissLabel: string;
    onSignUp?: () => void;
    onSignIn?: () => void;
    returnTo: string;
    onDismiss: () => void;
};

export function AuthGatePredictActions({
    signUpLabel,
    signInLabel,
    dismissLabel,
    onSignUp,
    onSignIn,
    returnTo,
    onDismiss,
}: AuthGatePredictActionsProps) {
    const providers = useSocialProviders();
    const signInWithGoogle = useGoogleSignIn(returnTo);

    return (
        <View className="gap-2.5">
            {providers.length > 0 ? (
                <SocialSignInGroup
                    labelPrefix="Continue with"
                    providers={providers}
                    onGoogle={signInWithGoogle}
                />
            ) : null}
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
