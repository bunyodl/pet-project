import { Check } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function GuestPerk({ label }: { label: string }) {
    return (
        <View className="flex-row items-center gap-2.5">
            <Icon
                as={Check}
                strokeWidth={2.6}
                className="text-primary-on-dark size-4.5"
            />
            <Text className="text-body text-on-dark min-w-0 flex-1">
                {label}
            </Text>
        </View>
    );
}
