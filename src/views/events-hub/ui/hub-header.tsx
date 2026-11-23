import { SlidersHorizontal } from 'lucide-react-native';
import { View } from 'react-native';

import { IconButton } from '@/shared/ui/icon-button';
import { Text } from '@/shared/ui/text';

export function HubHeader({ onOpenFilters }: { onOpenFilters: () => void }) {
    return (
        <View className="flex-row items-center justify-between px-4 pt-4">
            <Text
                role="heading"
                aria-level={1}
                className="text-display font-semibold"
            >
                Events
            </Text>
            <IconButton
                icon={SlidersHorizontal}
                label="Filter and sort"
                onPress={onOpenFilters}
            />
        </View>
    );
}
