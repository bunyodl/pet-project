import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

export function AchievementsError({ onRetry }: { onRetry: () => void }) {
    return (
        <View className="px-4 pt-6">
            <Banner
                variant="error"
                title="Your achievements didn't load"
                message="That's on our side. Give it a moment, then tap Retry."
                action={
                    <Button variant="outline" size="sm" shape="pill" onPress={onRetry}>
                        Retry
                    </Button>
                }
            />
        </View>
    );
}
