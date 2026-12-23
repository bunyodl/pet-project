import { useRouter } from 'expo-router';

import { InfoRow } from '@/views/two-factor/manage/ui/info-row';

import { routes } from '@/shared/config/routes';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { requireOnline } from '@/shared/lib/offline/require-online';
import { SettingsGroup } from '@/shared/ui/settings-group';

interface MethodGroupProps {
    deviceName: string;
}

export function MethodGroup({ deviceName }: MethodGroupProps) {
    const router = useRouter();
    const online = useIsOnline();

    return (
        <SettingsGroup title="Method">
            <InfoRow
                label="Authenticator App"
                description={`Added on ${deviceName}`}
                value="Replace"
                chevron
                offline={!online}
                onPress={() => {
                    if (requireOnline()) {
                        router.push(routes.twoFactor.start);
                    }
                }}
            />
        </SettingsGroup>
    );
}
