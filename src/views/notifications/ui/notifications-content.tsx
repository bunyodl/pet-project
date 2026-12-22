import { BellRing, CircleAlert } from 'lucide-react-native';
import { View } from 'react-native';

import type { FeedGroup, FeedRowItem } from '@/features/notifications-feed';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

import { FeedGroupSection } from './feed-group-section';
import { NotificationsSkeleton } from './notifications-skeleton';

type NotificationsContentProps = {
    status: 'ready' | 'error' | 'loading';
    groups: FeedGroup[];
    onOpen: (item: FeedRowItem) => void;
    onRetry: () => void;
};

export function NotificationsContent({
    status,
    groups,
    onOpen,
    onRetry,
}: NotificationsContentProps) {
    if (status === 'loading') return <NotificationsSkeleton />;
    if (status === 'error') {
        return (
            <EmptyState
                tone="error"
                icon={CircleAlert}
                title="Something Went Wrong"
                message="We could not load this right now. Try again in a moment."
                className="pt-16"
            >
                <Button onPress={onRetry}>Try Again</Button>
            </EmptyState>
        );
    }
    if (groups.length === 0) {
        return (
            <EmptyState
                icon={BellRing}
                title="You're All Caught Up"
                message="Fight announcements, results and reminders show up here."
                className="pt-16"
            />
        );
    }
    return (
        <View>
            {groups.map(group => (
                <FeedGroupSection
                    key={group.name}
                    group={group}
                    onOpen={onOpen}
                />
            ))}
        </View>
    );
}
