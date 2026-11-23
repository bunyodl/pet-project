import { CalendarX } from 'lucide-react-native';
import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

type ExploreEventsEmptyProps = {
    errorMessage: string | null;
    onRetry: () => void;
};

export function ExploreEventsEmpty({
    errorMessage,
    onRetry,
}: ExploreEventsEmptyProps) {
    if (errorMessage) {
        return (
            <View className="px-4 pt-5.5">
                <Banner
                    variant="error"
                    title="Could not load events"
                    message={errorMessage}
                    action={
                        <Button
                            variant="outline"
                            size="sm"
                            shape="pill"
                            onPress={onRetry}
                        >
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
