import { View } from 'react-native';

import { useSignInMethods } from '@/entities/user';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { useOnlineAction } from '@/shared/lib/offline/require-online';
import { Button } from '@/shared/ui/button';
import { GoogleIcon } from '@/shared/ui/icons';
import { Text } from '@/shared/ui/text';

import { useConnectGoogleMutation } from '../model/hooks/use-connect-google-mutation';
import { useDisconnectGoogleMutation } from '../model/hooks/use-disconnect-google-mutation';
import { useGoogleReturnError } from '../model/hooks/use-google-return-error';

/** The "Connected accounts" block of the profile settings. */
export function ConnectedAccounts() {
    return (
        <FeatureGate name="googleSignIn">
            <ConnectedAccountsContent />
        </FeatureGate>
    );
}

function ConnectedAccountsContent() {
    const signInMethods = useSignInMethods();
    const connect = useConnectGoogleMutation();
    const disconnect = useDisconnectGoogleMutation();
    const returnError = useGoogleReturnError('connect');
    const startConnect = useOnlineAction(() => connect.mutate());
    const startDisconnect = useOnlineAction((accountId: string) =>
        disconnect.mutate(accountId),
    );

    const google = signInMethods.data?.google;
    const isRedirecting = connect.isPending || connect.isSuccess;
    const error =
        connect.error?.message ??
        disconnect.error?.message ??
        signInMethods.error?.message ??
        (connect.isIdle ? returnError : null);

    return (
        <View className="flex-col gap-3">
            <Text role="heading" className="text-base font-semibold">
                Connected accounts
            </Text>

            <View className="border-border flex-row items-center justify-between gap-3 rounded-[10px] border px-4 py-3">
                <View className="flex-row items-center gap-3">
                    <GoogleIcon size={20} />
                    <View className="flex-col">
                        <Text className="text-sm font-medium">Google</Text>
                        <Text className="text-dust text-xs">
                            {google
                                ? 'Connected'
                                : 'Sign in with your Google account'}
                        </Text>
                    </View>
                </View>

                {google ? (
                    <Button
                        variant="muted"
                        onPress={() => startDisconnect(google.id)}
                        disabled={disconnect.isPending}
                    >
                        {disconnect.isPending
                            ? 'Disconnecting...'
                            : 'Disconnect'}
                    </Button>
                ) : (
                    <Button
                        variant="outline"
                        onPress={startConnect}
                        disabled={signInMethods.isLoading || isRedirecting}
                    >
                        {isRedirecting ? 'Redirecting...' : 'Connect Google'}
                    </Button>
                )}
            </View>

            {error ? (
                <Text className="text-destructive text-sm leading-[20px]">
                    {error}
                </Text>
            ) : null}
        </View>
    );
}
