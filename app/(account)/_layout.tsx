import { Stack } from 'expo-router';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { AccountSessionGate } from '@/app-shell/navigation/account-session-gate';
import { GatedOffExit } from '@/app-shell/navigation/gated-off-exit';

import { ACCOUNT_GATES } from '@/shared/config/route-gates/account-gates';
import { renderGatedScreens } from '@/shared/config/route-gates/render-gated-screens';
import { OfflineBanner } from '@/shared/ui/offline-banner';

export default function AccountLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');

    return (
        <GatedOffExit gates={ACCOUNT_GATES}>
            <View className="bg-background flex-1">
                <OfflineBanner />
                <View className="flex-1">
                    <AccountSessionGate>
                        <Stack
                            screenOptions={{
                                animation: 'none',
                                headerShown: false,
                                contentStyle: { backgroundColor },
                            }}
                        >
                            {renderGatedScreens(ACCOUNT_GATES)}
                        </Stack>
                    </AccountSessionGate>
                </View>
            </View>
        </GatedOffExit>
    );
}
