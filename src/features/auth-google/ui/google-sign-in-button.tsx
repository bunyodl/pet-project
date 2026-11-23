import { useLocalSearchParams } from 'expo-router';
import { View } from 'react-native';

import { AUTH_REDIRECT_QUERY_PARAM } from '@/shared/config/auth';
import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { useOnlineAction } from '@/shared/lib/offline/require-online';
import { Button } from '@/shared/ui/button';
import { GoogleIcon } from '@/shared/ui/icons';
import { Text } from '@/shared/ui/text';
import { getSafeRedirectPath } from '@/shared/utils/get-safe-redirect-path';

import { useGoogleReturnError } from '../model/hooks/use-google-return-error';
import { useGoogleSignInMutation } from '../model/hooks/use-google-sign-in-mutation';

/** "Continue with Google" and the "or" divider above an email form. */
export function GoogleSignInButton() {
    return (
        <FeatureGate name="googleSignIn">
            <GoogleSignInContent />
        </FeatureGate>
    );
}

function GoogleSignInContent() {
    const params = useLocalSearchParams<{
        [AUTH_REDIRECT_QUERY_PARAM]?: string | string[];
    }>();
    const redirectParam = params[AUTH_REDIRECT_QUERY_PARAM];
    const redirectTo = getSafeRedirectPath(
        (Array.isArray(redirectParam) ? redirectParam[0] : redirectParam) ??
            null,
    );
    const signIn = useGoogleSignInMutation(redirectTo);
    const returnError = useGoogleReturnError('signIn');
    const start = useOnlineAction(() => signIn.mutate());

    const isRedirecting = signIn.isPending || signIn.isSuccess;
    const error = signIn.isIdle ? returnError : signIn.error?.message;

    return (
        <>
            <View className="flex-col gap-2">
                <Button
                    variant="outline"
                    size="2xl"
                    shape="greyball"
                    onPress={start}
                    disabled={isRedirecting}
                >
                    <GoogleIcon size={20} />
                    {isRedirecting
                        ? 'Redirecting to Google...'
                        : 'Continue with Google'}
                </Button>
                {error ? (
                    <Text className="text-destructive text-sm leading-[20px]">
                        {error}
                    </Text>
                ) : null}
            </View>

            <View className="flex-row items-center gap-3">
                <View className="bg-border h-px flex-1" />
                <Text className="text-dust text-sm">or</Text>
                <View className="bg-border h-px flex-1" />
            </View>
        </>
    );
}
