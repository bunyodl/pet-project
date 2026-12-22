import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

type ProfileErrorProps = {
    offline: boolean;
    onRetry: () => void;
};

export function ProfileError({ offline, onRetry }: ProfileErrorProps) {
    return (
        <View className="px-4 pt-4">
            <Banner
                variant="error"
                title={offline ? "You're offline" : 'Could not load your level'}
                message={
                    offline
                        ? 'Your predictions are not saved on this phone yet. Connect to load them.'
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
