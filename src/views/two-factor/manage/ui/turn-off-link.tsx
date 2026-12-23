import { useRouter } from 'expo-router';
import { Pressable } from 'react-native';

import { routes } from '@/shared/config/routes';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';
import { Text } from '@/shared/ui/text';

const LABEL = 'Turn Off Two-Factor';

export function TurnOffLink() {
    const router = useRouter();
    const online = useIsOnline();

    if (!online) {
        return <OfflineDisabledButton label={LABEL} />;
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
            <Text className="text-body text-loss font-semibold">{LABEL}</Text>
        </Pressable>
    );
}
