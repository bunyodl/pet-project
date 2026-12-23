import { Stack } from 'expo-router';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { GatedOffExit } from '@/app-shell/navigation/gated-off-exit';

import { SessionGate } from '@/entities/user';

import { ACCOUNT_GATES } from '@/shared/config/route-gates/account-gates';
import { renderGatedScreens } from '@/shared/config/route-gates/render-gated-screens';
import { OfflineBanner } from '@/shared/ui/offline-banner';
import { Spinner } from '@/shared/ui/spinner';

export default function AccountLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');

    return (
        <GatedOffExit gates={ACCOUNT_GATES}>
            <View className="bg-background flex-1">
                <OfflineBanner />
                <View className="flex-1">
                    <SessionGate
                        required
                        fallback={
                            <View className="flex-1 items-center justify-center">
                                <Spinner />
                            </View>
                        }
                    >
                        <Stack
                            screenOptions={{
                                animation: 'none',
                                headerShown: false,
                                contentStyle: { backgroundColor },
                            }}
                        >
                            {renderGatedScreens(ACCOUNT_GATES)}
                        </Stack>
                    </SessionGate>
                </View>
            </View>
        </GatedOffExit>
    );
}
