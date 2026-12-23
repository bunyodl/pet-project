import type { ReactNode } from 'react';
import { View } from 'react-native';

import { SessionGate } from '@/entities/user';

import { Spinner } from '@/shared/ui/spinner';

export function AccountSessionGate({ children }: { children: ReactNode }) {
    return (
        <SessionGate
            required
            fallback={
                <View className="flex-1 items-center justify-center">
                    <Spinner />
                </View>
            }
        >
            {children}
        </SessionGate>
    );
}
