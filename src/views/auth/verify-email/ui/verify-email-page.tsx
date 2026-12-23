import { useLocalSearchParams } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { VerifyEmailFlow } from '@/features/auth-verify-email';

import { ScreenEnter } from '@/shared/ui/screen-enter';

export function VerifyEmailPage({ header }: { header: ReactNode }) {
    const { token, error, email } = useLocalSearchParams<{
        token?: string;
        error?: string;
        email?: string;
    }>();

    return (
        <ScreenEnter>
            <VerifyEmailFlow token={token} error={error} email={email} />
            <View className="absolute inset-x-0 top-0">{header}</View>
        </ScreenEnter>
    );
}
