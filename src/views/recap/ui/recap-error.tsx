import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

interface RecapErrorProps {
    offline: boolean;
    onRetry: () => void;
}

export function RecapError({ offline, onRetry }: RecapErrorProps) {
    return (
        <View className="px-4 pt-5">
            <Banner
                variant="error"
                title={offline ? "You're offline" : "Your recap didn't load"}
                message={
                    offline
                        ? 'This recap is not saved on your phone yet. Connect to load it.'
                        : "That's on our side. Give it a moment, then tap Retry."
                }
                action={
                    <Button variant="outline" size="sm" shape="pill" onPress={onRetry}>
                        Retry
                    </Button>
                }
            />
        </View>
    );
}
