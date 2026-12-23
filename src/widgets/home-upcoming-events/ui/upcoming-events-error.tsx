import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

interface UpcomingEventsErrorProps {
    onRetry: () => void;
}

export function UpcomingEventsError({ onRetry }: UpcomingEventsErrorProps) {
    return (
        <View className="px-4">
            <Banner
                variant="error"
                message="Couldn't load upcoming events."
                action={
                    <Button variant="outline" size="sm" onPress={onRetry}>
                        Retry
                    </Button>
                }
            />
        </View>
    );
}
