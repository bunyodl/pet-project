import { WifiOff } from 'lucide-react-native';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

interface OfflineEmptyStateProps {
    onRetry: () => void;
    onOpenSaved: () => void;
}

function OfflineEmptyState({ onRetry, onOpenSaved }: OfflineEmptyStateProps) {
    return (
        <EmptyState
            icon={WifiOff}
            title="You're Offline"
            message="This page is not saved on your phone yet. Connect to the internet to load it."
        >
            <Button onPress={onRetry}>Try Again</Button>
            <Button variant="outline" onPress={onOpenSaved}>
                Open Saved Events
            </Button>
        </EmptyState>
    );
}

export type { OfflineEmptyStateProps };
export { OfflineEmptyState };
