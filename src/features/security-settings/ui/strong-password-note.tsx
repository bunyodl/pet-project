import Check from 'lucide-react-native/icons/check';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function StrongPasswordNote() {
    return (
        <View className="flex-row items-center gap-1">
            <Icon as={Check} className="text-win size-3.5" strokeWidth={2.4} />
            <Text className="text-caption text-win">Strong password</Text>
        </View>
    );
}
