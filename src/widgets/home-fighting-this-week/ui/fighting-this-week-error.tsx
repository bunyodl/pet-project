import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

type FightingThisWeekErrorProps = {
    onRetry: () => void;
};

export function FightingThisWeekError({ onRetry }: FightingThisWeekErrorProps) {
    return (
        <View className="px-4">
            <Banner
                variant="error"
                message="Fighting This Week didn't load."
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
