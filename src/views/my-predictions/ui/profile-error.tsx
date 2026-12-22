import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

export function ProfileError({ onRetry }: { onRetry: () => void }) {
    return (
        <View className="px-4 pt-4">
            <Banner
                variant="error"
                message="Your level didn't load."
                action={
                    <Button
                        variant="white"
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
