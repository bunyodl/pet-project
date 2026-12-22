import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

type RecapErrorProps = {
    offline: boolean;
    onRetry: () => void;
};

export function RecapError({ offline, onRetry }: RecapErrorProps) {
    return (
        <View className="px-4 pt-5">
            <Banner
                variant="error"
                title={offline ? "You're offline" : 'Could not load your recap'}
                message={
                    offline
                        ? 'This recap is not saved on your phone yet. Connect to load it.'
                        : 'Something went wrong on our side. Please try again in a moment.'
                }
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
