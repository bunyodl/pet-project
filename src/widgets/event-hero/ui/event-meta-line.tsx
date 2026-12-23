import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

interface EventMetaLineProps {
    icon: ComponentProps<typeof Icon>['as'];
    text: string;
}

export function EventMetaLine({ icon, text }: EventMetaLineProps) {
    return (
        <View className="flex-row items-center gap-2.5">
            <Icon as={icon} className="text-text-muted size-4.5" />
            <Text className="text-body flex-1">{text}</Text>
        </View>
    );
}
