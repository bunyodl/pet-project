import { useRouter } from 'expo-router';
import WifiOff from 'lucide-react-native/icons/wifi-off';

import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';
import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

interface OfflineEmptyStateProps {
    onRetry: () => void;
    onOpenSaved?: () => void;
}

function OfflineEmptyState({ onRetry, onOpenSaved }: OfflineEmptyStateProps) {
    const router = useRouter();
    const saved = useFeature('saved');

    return (
        <EmptyState
            icon={WifiOff}
            title="You're Offline"
            message="This page hasn't been opened on this phone yet, so there's nothing saved to show. It loads as soon as you're back online."
        >
            <Button onPress={onRetry}>Try Again</Button>
            {saved.enabled ? (
                <Button
                    variant="ghost"
                    role="link"
                    onPress={onOpenSaved ?? (() => router.push(routes.saved))}
                >
                    Open Saved Events
                </Button>
            ) : null}
        </EmptyState>
    );
}

export type { OfflineEmptyStateProps };
export { OfflineEmptyState };
