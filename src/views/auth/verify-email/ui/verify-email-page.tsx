import { useLocalSearchParams } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { VerifyEmailFlow } from '@/features/auth-verify-email';

import { ScreenEnter } from '@/shared/ui/screen-enter';

type VerifyEmailParams = {
    token?: string;
    error?: string;
    email?: string;
};

export function VerifyEmailPage({ header }: { header: ReactNode }) {
    const { token, error, email } = useLocalSearchParams<VerifyEmailParams>();

    return (
        <ScreenEnter>
            <VerifyEmailFlow token={token} error={error} email={email} />
            <View className="absolute inset-x-0 top-0">{header}</View>
        </ScreenEnter>
    );
}
