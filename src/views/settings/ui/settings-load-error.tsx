import { View } from 'react-native';

import { SettingsHeader } from '@/views/settings/ui/settings-header';

import { ServerErrorView } from '@/widgets/server-error';

interface SettingsLoadErrorProps {
    error: unknown;
    onRetry: () => void;
}

export function SettingsLoadError({ error, onRetry }: SettingsLoadErrorProps) {
    return (
        <View className="bg-background flex-1">
            <View className="px-4">
                <SettingsHeader />
            </View>
            <ServerErrorView error={error} onRetry={onRetry} />
        </View>
    );
}
