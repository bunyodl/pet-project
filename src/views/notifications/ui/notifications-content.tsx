import BellRing from 'lucide-react-native/icons/bell-ring';
import CircleAlert from 'lucide-react-native/icons/circle-alert';
import { View } from 'react-native';

import type { FeedGroup, FeedRowItem } from '@/features/notifications-feed';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

import { FeedGroupSection } from './feed-group-section';
import { NotificationsSkeleton } from './notifications-skeleton';

interface NotificationsContentProps {
    status: 'ready' | 'error' | 'loading';
    groups: FeedGroup[];
    onOpen: (item: FeedRowItem) => void;
    onRetry: () => void;
}

export function NotificationsContent({
    status,
    groups,
    onOpen,
    onRetry,
}: NotificationsContentProps) {
    if (status === 'loading') {
        return <NotificationsSkeleton />;
    }
    if (status === 'error') {
        return (
            <EmptyState
                tone="error"
                icon={CircleAlert}
                title="Something Went Wrong"
                message="This didn't load. Give it a moment, then try again."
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
                <FeedGroupSection key={group.name} group={group} onOpen={onOpen} />
            ))}
        </View>
    );
}
