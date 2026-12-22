import { View } from 'react-native';

import { useSignInMethods } from '@/entities/user';

import { Button } from '@/shared/ui/button';
import { GoogleIcon } from '@/shared/ui/icons/google-icon';
import { Text } from '@/shared/ui/text';

import { useDisconnectGoogleMutation } from '../model/hooks/use-disconnect-google-mutation';
import { useLinkGoogleAccount } from '../model/hooks/use-link-google-account';
import { useOnlineAction } from '../model/hooks/use-online-action';

export function ConnectedAccountsContent() {
    const signInMethods = useSignInMethods();
    const connect = useLinkGoogleAccount();
    const disconnect = useDisconnectGoogleMutation();
    const startConnect = useOnlineAction(() => connect.mutate());
    const startDisconnect = useOnlineAction((accountId: string) =>
        disconnect.mutate(accountId),
    );

    const google = signInMethods.data?.google;
    const error =
        connect.error?.message ??
        disconnect.error?.message ??
        signInMethods.error?.message;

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
                        disabled={signInMethods.isLoading || connect.isPending}
                    >
                        {connect.isPending ? 'Connecting...' : 'Connect Google'}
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
