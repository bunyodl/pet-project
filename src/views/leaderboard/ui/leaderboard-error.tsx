import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

export function LeaderboardError({ onRetry }: { onRetry: () => void }) {
    return (
        <View className="px-4 pt-6">
            <Banner
                variant="error"
                title="Could not load the leaderboard"
                message="Something went wrong on our side. Please try again in a moment."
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
