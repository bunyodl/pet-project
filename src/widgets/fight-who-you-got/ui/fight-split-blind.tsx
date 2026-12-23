import EyeOff from 'lucide-react-native/icons/eye-off';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function FightSplitBlind() {
    return (
        <View className="border-border h-10 flex-row items-center justify-center gap-2 rounded-md border border-dashed">
            <Icon as={EyeOff} className="text-text-muted size-4" />
            <Text className="text-body-sm text-text-muted">
                Blind pick on · split shows after you lock in
            </Text>
        </View>
    );
}
