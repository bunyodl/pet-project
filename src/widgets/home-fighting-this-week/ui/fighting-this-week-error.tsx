import { View } from 'react-native';

import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';

interface FightingThisWeekErrorProps {
    onRetry: () => void;
}

export function FightingThisWeekError({ onRetry }: FightingThisWeekErrorProps) {
    return (
        <View className="px-4">
            <Banner
                variant="error"
                message="Couldn't load this week's fighters."
                action={
                    <Button variant="outline" size="sm" onPress={onRetry}>
                        Retry
                    </Button>
                }
            />
        </View>
    );
}
