import CalendarX from 'lucide-react-native/icons/calendar-x';
import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { OfflineEmptyState } from '@/shared/ui/offline-empty-state';

interface ExploreEventsEmptyProps {
    errorMessage: string | null;
    offline: boolean;
    onRetry: () => void;
}

export function ExploreEventsEmpty({ errorMessage, offline, onRetry }: ExploreEventsEmptyProps) {
    if (offline) {
        return <OfflineEmptyState onRetry={onRetry} />;
    }
    if (errorMessage) {
        return (
            <View className="px-4 pt-5.5">
                <Banner
                    variant="error"
                    message={errorMessage}
                    action={
                        <Button variant="white" size="sm" shape="pill" onPress={onRetry}>
                            Retry
                        </Button>
                    }
                />
            </View>
        );
    }

    return (
        <EmptyState
            icon={CalendarX}
            title="No Upcoming Events"
            message="New events appear here as organizations announce them."
            className="pt-12"
        />
    );
}
