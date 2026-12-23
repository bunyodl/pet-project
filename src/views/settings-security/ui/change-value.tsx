import ChevronRight from 'lucide-react-native/icons/chevron-right';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function ChangeValue() {
    return (
        <View className="flex-row items-center gap-1">
            <Text className="text-body-sm text-text-muted">Change</Text>
            <Icon as={ChevronRight} className="text-text-muted size-4" />
        </View>
    );
}
