import { Check } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

type PerkRowProps = { title: string; description: string };

export function PerkRow({ title, description }: PerkRowProps) {
    return (
        <View role="listitem" className="flex-row items-start gap-3.5">
            <View
                aria-hidden
                className="bg-win-bg size-7 items-center justify-center rounded-full"
            >
                <Icon
                    as={Check}
                    strokeWidth={3}
                    className="text-win size-3.5"
                />
            </View>
            <View className="flex-1 gap-0.5">
                <Text className="text-body-lg font-semibold">{title}</Text>
                <Text className="text-body-sm text-text-muted leading-[1.5]">
                    {description}
                </Text>
            </View>
        </View>
    );
}
