import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { FeatureGate } from '@/shared/config/feature-flags/feature-gate';
import { routes } from '@/shared/config/routes';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

interface GuestPromptCardProps {
    onDismiss: () => void;
}

export function GuestPromptCard({ onDismiss }: GuestPromptCardProps) {
    const router = useRouter();

    return (
        <View
            role="region"
            aria-label="Create an account"
            className="bg-primary-tint greyball-border mx-4 mt-7 gap-4 rounded-none p-6"
        >
            <View className="gap-1.5">
                <Text role="heading" aria-level={2} className="text-card-title font-semibold">
                    Think You Know Fights?
                </Text>
                <Text className="text-body text-text-secondary">
                    Create a free account to predict every bout, earn XP and climb the leaderboard.
                </Text>
            </View>
            <View className="flex-row gap-2">
                <FeatureGate name="signUp">
                    <Button
                        size="xl"
                        className="flex-1"
                        onPress={() => router.push(routes.signUp())}
                    >
                        Create Account
                    </Button>
                </FeatureGate>
                <Button
                    variant="ghost"
                    size="xl"
                    shape="default"
                    className="rounded-lg px-4.5"
                    textClassName="text-ink text-body font-medium"
                    onPress={onDismiss}
                >
                    Not Now
                </Button>
            </View>
        </View>
    );
}
