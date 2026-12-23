import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { OffscreenShareCard, type RecapShareData, useShareImage } from '@/features/share-card';

import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';
import { Button } from '@/shared/ui/button';

export function RecapFooter({ card }: { card: RecapShareData }) {
    const router = useRouter();
    const image = useShareImage('recap', card);
    const { enabled: shareOn } = useFeature('shareCards');
    const { enabled: leaderboardOn } = useFeature('seasonLeaderboard');

    if (!shareOn && !leaderboardOn) {
        return null;
    }

    return (
        <View className="mt-auto flex-row gap-2.5 px-4 pt-6">
            {shareOn ? (
                <Button
                    size="cta"
                    className="flex-1"
                    loading={image.sharing}
                    onPress={() => void image.share()}
                >
                    Share Recap
                </Button>
            ) : null}
            {shareOn ? <OffscreenShareCard image={image} /> : null}
            {leaderboardOn ? (
                <Button
                    variant="outline"
                    shape="default"
                    className="h-14 rounded-lg px-[18px]"
                    textClassName="text-body font-medium"
                    onPress={() => router.push(routes.leaderboard)}
                >
                    Leaderboard
                </Button>
            ) : null}
        </View>
    );
}
