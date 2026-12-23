import { useSegments } from 'expo-router';
import type { ReactNode } from 'react';
import { View } from 'react-native';

import { PRIVATE_SEGMENTS } from '@/app-shell/config/route-segments';

import { SessionGate } from '@/entities/user';

import { Spinner } from '@/shared/ui/spinner';

export function SiteSessionGate({ children }: { children: ReactNode }) {
    const segments: string[] = useSegments();
    const [, area = '', page] = segments;
    const isPrivateRoute = PRIVATE_SEGMENTS.includes(area) && Boolean(page);

    return (
        <SessionGate
            required={isPrivateRoute}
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
