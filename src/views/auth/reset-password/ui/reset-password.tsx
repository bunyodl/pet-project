import { useLocalSearchParams } from 'expo-router';

import { AuthBackHeader } from '@/widgets/auth-back-header';

import { ExpiredLink, ResetPasswordForm } from '@/features/auth-reset-password';

import { routes } from '@/shared/config/routes';
import { ScreenEnter } from '@/shared/ui/screen-enter';

export function ResetPasswordPage() {
    const { token, error, email } = useLocalSearchParams<{
        token?: string;
        error?: string;
        email?: string;
    }>();
    const linkUsable = Boolean(token) && !error;

    return (
        <ScreenEnter>
            <AuthBackHeader cancel fallbackHref={routes.signIn()} />
            {linkUsable && token ? (
                <ResetPasswordForm token={token} email={email} />
            ) : (
                <ExpiredLink />
            )}
        </ScreenEnter>
    );
}
