import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

type UpcomingEventsErrorProps = {
    onRetry: () => void;
};

export function UpcomingEventsError({ onRetry }: UpcomingEventsErrorProps) {
    return (
        <View className="px-4">
            <Banner
                variant="error"
                message="Upcoming Events didn't load."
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
