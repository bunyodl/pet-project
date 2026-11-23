import { useLocalSearchParams, useRouter } from 'expo-router';
import { X } from 'lucide-react-native';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { ExpiredLink, ResetPasswordForm } from '@/features/auth-reset-password';

import { routes } from '@/shared/config/routes';
import { IconButton } from '@/shared/ui/icon-button';
import { ScreenEnter } from '@/shared/ui/screen-enter';

const HEADER_TOP = 56;

type ResetPasswordParams = {
    token?: string;
    error?: string;
    email?: string;
};

export function ResetPasswordPage() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    const { token, error, email } = useLocalSearchParams<ResetPasswordParams>();
    const linkUsable = Boolean(token) && !error;

    return (
        <ScreenEnter>
            <View
                className="px-4"
                style={{ paddingTop: Math.max(insets.top, HEADER_TOP) }}
            >
                <IconButton
                    icon={X}
                    label="Cancel"
                    onPress={() => router.replace(routes.signIn())}
                />
            </View>
            {linkUsable && token ? (
                <ResetPasswordForm token={token} email={email} />
            ) : (
                <ExpiredLink />
            )}
        </ScreenEnter>
    );
}
