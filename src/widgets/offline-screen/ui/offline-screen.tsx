import { useRouter } from 'expo-router';
import { WifiOff } from 'lucide-react-native';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { useFeature } from '@/shared/hooks/use-feature';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { ReconnectStatus } from './reconnect-status';

export function OfflineScreen({ onRetry }: { onRetry: () => void }) {
    const router = useRouter();
    const saved = useFeature('saved');

    return (
        <View className="bg-background flex-1 items-center px-8 pt-37.5">
            <View className="greyball-tile-border bg-surface size-21 items-center justify-center">
                <Icon
                    as={WifiOff}
                    strokeWidth={1.8}
                    className="text-text-muted size-9.5"
                />
            </View>
            <Text
                role="heading"
                className="mt-6 text-center text-[24px] leading-[1.2] font-bold"
            >
                You're Offline
            </Text>
            <Text className="text-body-lg text-text-secondary mt-2.5 text-center">
                This page hasn't been opened on this phone yet, so there's
                nothing saved to show. It loads as soon as you're back online.
            </Text>
            <View className="mt-7 gap-1.5 self-stretch">
                <Button onPress={onRetry}>Try Again</Button>
                {saved.enabled ? (
                    <Button
                        variant="ghost"
                        role="link"
                        onPress={() => router.push(routes.saved)}
                    >
                        Open Saved Events
                    </Button>
                ) : null}
            </View>
            <ReconnectStatus />
        </View>
    );
}
