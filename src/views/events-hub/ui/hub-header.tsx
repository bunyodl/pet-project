import SlidersHorizontal from 'lucide-react-native/icons/sliders-horizontal';
import { View } from 'react-native';

import { IconButton } from '@/shared/ui/icon-button';
import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { Text } from '@/shared/ui/text';

interface HubHeaderProps {
    onOpenFilters: () => void;
    filterRef?: FocusTarget;
}

export function HubHeader({ onOpenFilters, filterRef }: HubHeaderProps) {
    return (
        <View className="flex-row items-center justify-between px-4">
            <Text role="heading" aria-level={1} className="text-display font-semibold">
                Events
            </Text>
            <IconButton
                ref={filterRef}
                icon={SlidersHorizontal}
                label="Filter and sort"
                onPress={onOpenFilters}
            />
        </View>
    );
}
