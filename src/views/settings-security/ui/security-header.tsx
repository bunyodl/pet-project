import { View } from 'react-native';

import { useLeaveSecurity } from '@/views/settings-security/model/hooks/use-leave-security';

import { ScreenHeader } from '@/shared/ui/screen-header';
import { Text } from '@/shared/ui/text';

export function SecurityHeader() {
    const leave = useLeaveSecurity();

    return (
        <View className="gap-2">
            <ScreenHeader backLabel="Settings" onBack={leave} />
            <Text
                role="heading"
                aria-level={1}
                className="text-display font-semibold"
            >
                Security
            </Text>
        </View>
    );
}
