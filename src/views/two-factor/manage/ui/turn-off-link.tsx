import { useRouter } from 'expo-router';
import { Pressable } from 'react-native';

import { TURN_OFF_LABEL } from '@/views/two-factor/manage/config/manage-copy';

import { routes } from '@/shared/config/routes';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';
import { Text } from '@/shared/ui/text';

export function TurnOffLink() {
    const router = useRouter();
    const online = useIsOnline();

    if (!online) {
        return <OfflineDisabledButton label={TURN_OFF_LABEL} />;
    }
    return (
        <Pressable
            role="link"
            onPress={() => {
                if (requireOnline()) {
                    router.push(routes.twoFactor.off);
                }
            }}
            className="h-12 items-center justify-center active:opacity-70"
        >
            <Text className="text-body text-loss font-semibold">{TURN_OFF_LABEL}</Text>
        </Pressable>
    );
}
