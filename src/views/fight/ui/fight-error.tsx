import { CircleAlert, WifiOff } from 'lucide-react-native';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';

interface FightErrorProps {
    offline: boolean;
    onRetry: () => void;
}

export function FightError({ offline, onRetry }: FightErrorProps) {
    return (
        <EmptyState
            className="bg-background flex-1 justify-center"
            tone={offline ? 'default' : 'error'}
            icon={offline ? WifiOff : CircleAlert}
            title={offline ? "You're Offline" : 'Something Went Wrong'}
            message={
                offline
                    ? 'This fight is not saved on your phone yet. Connect to the internet to load it.'
                    : 'We could not load this fight right now. Try again in a moment.'
            }
        >
            <Button onPress={onRetry}>Try Again</Button>
        </EmptyState>
    );
}
