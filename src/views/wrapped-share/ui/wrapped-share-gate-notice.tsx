import { useRouter } from 'expo-router';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

import { WRAPPED_SHARE_GATE_COPY as COPY } from '../config/wrapped-share-screen';

export function WrappedShareGateNotice({ onRetry }: { onRetry: () => void }) {
    const router = useRouter();
    const online = useIsOnline();

    return (
        <View className="bg-navy flex-1 justify-center gap-3 px-7">
            <Text role="heading" className="text-title font-display text-on-dark">
                {online ? COPY.errorTitle : COPY.offlineTitle}
            </Text>
            <Text className="text-body text-on-dark-muted">
                {online ? COPY.errorMessage : COPY.offlineMessage}
            </Text>
            <View className="mt-2 gap-2">
                <Button variant="white" size="xl" onPress={onRetry}>
                    {COPY.retry}
                </Button>
                <Button variant="on-dark" size="xl" onPress={() => router.navigate(routes.home)}>
                    {COPY.close}
                </Button>
            </View>
        </View>
    );
}
