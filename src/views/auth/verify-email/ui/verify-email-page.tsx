import { useLocalSearchParams } from 'expo-router';

import { VerifyEmailFlow } from '@/features/auth-verify-email';

import { ScreenEnter } from '@/shared/ui/screen-enter';

export function VerifyEmailPage() {
    const { token, error, email } = useLocalSearchParams<{
        token?: string;
        error?: string;
        email?: string;
    }>();

    return (
        <ScreenEnter>
            <VerifyEmailFlow token={token} error={error} email={email} />
        </ScreenEnter>
    );
}
