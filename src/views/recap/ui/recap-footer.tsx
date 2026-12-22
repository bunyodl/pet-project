import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';
import { Button } from '@/shared/ui/button';

export function RecapFooter() {
    const router = useRouter();
    const { enabled: shareOn } = useFeature('shareCards');
    const { enabled: leaderboardOn } = useFeature('seasonLeaderboard');

    if (!shareOn && !leaderboardOn) return null;

    return (
        <View className="mt-auto flex-row gap-2.5 px-4 pt-6">
            {shareOn ? (
                <Button size="cta" className="flex-1">
                    Share Recap
                </Button>
            ) : null}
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
