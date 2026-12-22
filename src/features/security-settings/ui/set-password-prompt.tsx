import { View } from 'react-native';

import { useSetPasswordLinkMutation } from '@/features/security-settings/model/hooks/use-set-password-link-mutation';

import { useGetCurrentUser } from '@/entities/user';

import { requireOnline } from '@/shared/lib/offline/require-online';
import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

export function SetPasswordPrompt() {
    const { data: user } = useGetCurrentUser();
    const setPasswordLink = useSetPasswordLinkMutation();

    if (setPasswordLink.isSuccess) {
        return (
            <Text className="text-body text-foreground">
                {`We sent a link to ${user?.email}. Open it to set your password.`}
            </Text>
        );
    }

    const sendLink = () => {
        if (!user || setPasswordLink.isPending || !requireOnline()) return;
        setPasswordLink.mutate({ email: user.email });
    };

    return (
        <View className="gap-4">
            <Text className="text-body text-foreground">
                You sign in with Google, so your account has no password yet. To
                set one, we will email you a link. Setting it signs you out
                everywhere, so sign in again after.
            </Text>
            {setPasswordLink.error ? (
                <Banner
                    variant="error"
                    message={setPasswordLink.error.message}
                />
            ) : null}
            <Button
                size="cta"
                loading={setPasswordLink.isPending}
                disabled={!user}
                onPress={sendLink}
            >
                Email me a link
            </Button>
        </View>
    );
}
