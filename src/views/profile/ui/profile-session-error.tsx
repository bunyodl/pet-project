import { CircleAlert } from 'lucide-react-native';
import { View } from 'react-native';

import { Button } from '@/shared/ui/button';
import { EmptyState } from '@/shared/ui/empty-state';
import { SafeTop } from '@/shared/ui/safe-top';

export function ProfileSessionError({ onRetry }: { onRetry: () => void }) {
    return (
        <View className="bg-background flex-1">
            <SafeTop />
            <EmptyState
                tone="error"
                icon={CircleAlert}
                title="Couldn't Check Your Session"
                message="We could not load your profile right now. Try again in a moment."
                className="pt-16"
            >
                <Button onPress={onRetry}>Try Again</Button>
            </EmptyState>
        </View>
    );
}
