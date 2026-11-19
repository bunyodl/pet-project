import { View } from 'react-native';

import { useGetCurrentUser } from '@/entities/user';

import { requireOnline } from '@/shared/lib/offline/require-online';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

import { useSetPasswordLinkMutation } from '../model/hooks/use-set-password-link-mutation';

/** A Google-only user has no password to change, so they get a reset link to set one. */
export function SetPasswordPrompt() {
    const { data: user } = useGetCurrentUser();
    const setPasswordLink = useSetPasswordLinkMutation();

    if (setPasswordLink.isSuccess) {
        return (
            <Text className="text-sm leading-[20px]">
                {`We sent a link to ${user?.email}. Open it to set your password.`}
            </Text>
        );
    }

    const sendLink = () => {
        if (!user || !requireOnline()) return;
        setPasswordLink.mutate({ email: user.email });
    };

    return (
        <View className="flex-col gap-3">
            <Text className="text-sm leading-[20px]">
                You sign in with Google, so your account has no password yet. To
                set one, we will email you a link. Setting it signs you out
                everywhere, so sign in again after.
            </Text>

            {setPasswordLink.error ? (
                <Text className="text-destructive text-sm leading-[20px]">
                    {setPasswordLink.error.message}
                </Text>
            ) : null}

            <Button
                size="lg"
                className="self-start"
                onPress={sendLink}
                disabled={!user || setPasswordLink.isPending}
            >
                {setPasswordLink.isPending ? 'Sending...' : 'Email me a link'}
            </Button>
        </View>
    );
}
