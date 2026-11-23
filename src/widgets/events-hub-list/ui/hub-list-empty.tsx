import { CalendarX } from 'lucide-react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

import { HubOfflineState } from './hub-offline-state';
import { HubSkeleton } from './hub-skeleton';

type HubListEmptyProps = {
    isLoading: boolean;
    failed: boolean;
    online: boolean;
    onRetry: () => void;
};

export function HubListEmpty({
    isLoading,
    failed,
    online,
    onRetry,
}: HubListEmptyProps) {
    if (isLoading) return <HubSkeleton />;
    if (!online) return <HubOfflineState onRetry={onRetry} />;
    if (failed) {
        return (
            <Banner
                variant="error"
                className="mx-4 mt-6"
                title="Couldn't load events"
                message="Check your connection and try again."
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
        );
    }
    return (
        <EmptyState
            className="pt-14"
            icon={CalendarX}
            title="No Events Found"
            message="Nothing matches these filters yet."
        />
    );
}
