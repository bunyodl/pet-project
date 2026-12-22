import { Check } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

export function SavedPickBanner({ pickLine }: { pickLine: string }) {
    return (
        <View
            role="status"
            className="bg-primary-tint greyball-border flex-row items-center gap-2.5 rounded-none px-3.5 py-3"
        >
            <Icon
                as={Check}
                className="text-primary-text size-4.5"
                strokeWidth={2.4}
            />
            <Text className="text-body-sm text-primary-text flex-1 font-medium">
                {'Your pick is saved: '}
                <Text className="text-body-sm text-primary-text font-bold">
                    {pickLine}
                </Text>
            </Text>
        </View>
    );
}
