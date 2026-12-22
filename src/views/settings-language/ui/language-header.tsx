import { View } from 'react-native';

import { useLeaveLanguageSettings } from '@/views/settings-language/model/hooks/use-leave-language-settings';

import { ScreenHeader } from '@/shared/ui/screen-header';
import { Text } from '@/shared/ui/text';

export function LanguageHeader() {
    const leave = useLeaveLanguageSettings();

    return (
        <View className="gap-2">
            <ScreenHeader backLabel="Settings" onBack={leave} />
            <Text
                role="heading"
                aria-level={1}
                className="text-display font-semibold"
            >
                Language
            </Text>
        </View>
    );
}
