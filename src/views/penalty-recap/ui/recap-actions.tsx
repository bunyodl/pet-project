import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { OffscreenShareCard, type RecapShareData, useShareImage } from '@/features/share-card';

import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';
import { Button } from '@/shared/ui/button';

export function RecapActions({ card }: { card: RecapShareData }) {
    const router = useRouter();
    const image = useShareImage('recap', card);
    const { enabled: shareOn } = useFeature('shareCards');

    return (
        <View className="mt-auto gap-2.5 px-4 pt-6">
            {shareOn ? (
                <Button size="cta" loading={image.sharing} onPress={() => void image.share()}>
                    Share My Recap
                </Button>
            ) : null}
            {shareOn ? <OffscreenShareCard image={image} /> : null}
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
