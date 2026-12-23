import { View } from 'react-native';

import type { FeedGroup, FeedRowItem } from '@/features/notifications-feed';

import { Text } from '@/shared/ui/text';

import { FeedRow } from './feed-row';

interface FeedGroupSectionProps {
    group: FeedGroup;
    onOpen: (item: FeedRowItem) => void;
}

export function FeedGroupSection({ group, onOpen }: FeedGroupSectionProps) {
    return (
        <View className="pt-4">
            <Text
                role="heading"
                aria-level={2}
                className="text-label-caps text-text-muted mb-1 font-semibold uppercase"
            >
                {group.name}
            </Text>
            {group.items.map(item => (
                <FeedRow key={item.id} item={item} onOpen={onOpen} />
            ))}
        </View>
    );
}
