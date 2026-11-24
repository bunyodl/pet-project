import Constants from 'expo-constants';
import { View } from 'react-native';

import { formatAppVersion } from '@/views/settings/lib/format-app-version';

import { Logo } from '@/shared/ui/logo';
import { Text } from '@/shared/ui/text';

const WORDMARK_HEIGHT = 20;

export function SettingsFooter() {
    const version = formatAppVersion(
        Constants.expoConfig?.version,
        Constants.nativeBuildVersion,
    );

    return (
        <View className="items-center gap-2.5 pt-3.5">
            <Logo variant="wordmark" height={WORDMARK_HEIGHT} />
            <Text className="text-caption text-text-muted">{version}</Text>
        </View>
    );
}
