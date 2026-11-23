import { View } from 'react-native';

import { useNotifPrimeActions } from '@/views/onboarding/model/hooks/use-notif-prime-actions';

import { Button } from '@/shared/ui/button';
import { Text } from '@/shared/ui/text';

export function NotifPrimeActions() {
    const { busy, turnOn, maybeLater } = useNotifPrimeActions();

    return (
        <View className="gap-2.5 px-6 pb-10">
            <Button size="cta" loading={busy} onPress={turnOn}>
                Turn On Alerts
            </Button>
            <Button
                variant="text"
                size="xl"
                disabled={busy}
                onPress={maybeLater}
                textClassName="text-body text-text-secondary font-medium"
            >
                Maybe Later
            </Button>
            <Text className="text-micro text-text-muted text-center">
                Your phone will ask to confirm next.
            </Text>
        </View>
    );
}
