import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';
import { Button } from '@/shared/ui/button';

export function RecapActions() {
    const router = useRouter();
    const { enabled: shareOn } = useFeature('shareCards');

    return (
        <View className="mt-auto gap-2.5 px-4 pt-6">
            {shareOn ? <Button size="cta">Share My Recap</Button> : null}
            <Button
                variant="text"
                className="min-h-12"
                textClassName="text-body font-medium text-primary-text"
                onPress={() => router.push(routes.penalty.results)}
            >
                See All Picks
            </Button>
        </View>
    );
}
