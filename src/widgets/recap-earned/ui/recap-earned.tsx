import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { openUnlock } from '@/features/prediction-recap';
import { usePredictionSettings } from '@/features/prediction-settings';

import { routes } from '@/shared/config/routes';
import { Text } from '@/shared/ui/text';

import { useEarnedTonight } from '../model/hooks/use-earned-tonight';
import { EarnedCard } from './earned-card';

export function RecapEarned({ eventSlug }: { eventSlug: string }) {
    const router = useRouter();
    const earned = useEarnedTonight(eventSlug);
    const { settings } = usePredictionSettings();

    if (earned.length === 0) return null;

    return (
        <View className="gap-3">
            <Text
                role="heading"
                aria-level={2}
                className="text-card-title text-ink font-semibold"
            >
                Earned Tonight
            </Text>
            <View className="flex-row gap-3">
                {earned.map(achievement => (
                    <EarnedCard
                        key={achievement.id}
                        achievement={achievement}
                        onPress={() =>
                            achievement.unlockedTonight
                                ? openUnlock('achievement', {
                                      eventSlug,
                                      vibration: settings.vibration,
                                  })
                                : router.push(routes.achievements)
                        }
                    />
                ))}
            </View>
        </View>
    );
}
