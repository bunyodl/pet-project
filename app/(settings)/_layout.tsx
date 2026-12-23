import { Stack } from 'expo-router';
import { View } from 'react-native';
import { useResolveClassNames } from 'uniwind';

import { GatedOffExit } from '@/app-shell/navigation/gated-off-exit';

import { renderGatedScreens } from '@/shared/config/route-gates/render-gated-screens';
import { SETTINGS_GATES } from '@/shared/config/route-gates/settings-gates';
import { OfflineBanner } from '@/shared/ui/offline-banner';

export default function SettingsLayout() {
    const { backgroundColor } = useResolveClassNames('bg-background');

    return (
        <GatedOffExit gates={SETTINGS_GATES}>
            <View className="bg-background flex-1">
                <OfflineBanner />
                <View className="flex-1">
                    <Stack
                        screenOptions={{
                            animation: 'none',
                            headerShown: false,
                            contentStyle: { backgroundColor },
                        }}
                    >
                        {renderGatedScreens(SETTINGS_GATES)}
                    </Stack>
                </View>
            </View>
        </GatedOffExit>
    );
}
