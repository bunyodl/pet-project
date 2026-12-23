import WifiOff from 'lucide-react-native/icons/wifi-off';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

export function SearchOffline({ onRetry }: { onRetry: () => void }) {
    return (
        <EmptyState
            icon={WifiOff}
            title="You're Offline"
            message="Connect to the internet to search fighters, events and organizations."
            className="px-8 pt-20"
        >
            <Button onPress={onRetry}>Try Again</Button>
        </EmptyState>
    );
}
