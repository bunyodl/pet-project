import { useRouter } from 'expo-router';
import WifiOff from 'lucide-react-native/icons/wifi-off';

import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { OfflineEmptyState } from '@/shared/ui/offline-empty-state';

export function ExploreOrganizationsOffline({ onRetry }: { onRetry: () => void }) {
    const router = useRouter();
    const saved = useFeature('saved');

    if (saved.enabled) {
        return (
            <OfflineEmptyState onRetry={onRetry} onOpenSaved={() => router.push(routes.saved)} />
        );
    }

    return (
        <EmptyState
            icon={WifiOff}
            title="You're Offline"
            message="This page is not saved on your phone yet. Connect to the internet to load it."
        >
            <Button onPress={onRetry}>Try Again</Button>
        </EmptyState>
    );
}
