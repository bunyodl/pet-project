import { Pressable, View } from 'react-native';

import type { FeedRowItem } from '@/features/notifications-feed';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { FeedRowIcon } from './feed-row-icon';

type FeedRowProps = {
    item: FeedRowItem;
    onOpen: (item: FeedRowItem) => void;
};

export function FeedRow({ item, onOpen }: FeedRowProps) {
    return (
        <Pressable
            role="link"
            aria-label={`${item.unread ? 'Unread. ' : ''}${item.text} ${item.timeLabel}`}
            onPress={() => onOpen(item)}
            className="border-divider flex-row gap-3.5 border-b py-3.5 active:opacity-70"
        >
            <FeedRowIcon kind={item.kind} badge={item.badge} />
            <View className="flex-1 gap-[3px]">
                <Text
                    className={cn(
                        'text-body text-ink leading-[1.4]',
                        item.unread ? 'font-semibold' : 'font-normal',
                    )}
                >
                    {item.text}
                </Text>
                <Text className="text-caption text-text-muted">
                    {item.timeLabel}
                </Text>
            </View>
            {item.unread ? (
                <View
                    aria-hidden
                    className="bg-primary rounded-pill mt-1.5 size-2.5"
                />
            ) : null}
        </Pressable>
    );
}
