import { formatDay } from '@/views/two-factor/manage/lib/format-day';
import { InfoRow } from '@/views/two-factor/manage/ui/info-row';

import { useRemoveTrustedDevice } from '@/features/two-factor';

import type { TrustedDevice } from '@/shared/api/mock/two-factor/two-factor';
import { useIsOnline } from '@/shared/hooks/use-is-online';
import { SettingsGroup } from '@/shared/ui/settings-group';

type TrustedDevicesGroupProps = {
    devices: TrustedDevice[];
};

export function TrustedDevicesGroup({ devices }: TrustedDevicesGroupProps) {
    const online = useIsOnline();
    const remove = useRemoveTrustedDevice();

    return (
        <SettingsGroup title="Trusted Devices">
            {devices.map(device => (
                <InfoRow
                    key={device.id}
                    label={
                        device.current
                            ? `${device.name} · This device`
                            : device.name
                    }
                    description={
                        device.current
                            ? `Won’t ask for a code until ${formatDay(device.trustedUntil)}`
                            : `Trusted until ${formatDay(device.trustedUntil)}`
                    }
                    value={device.current ? undefined : 'Remove'}
                    offline={!online && !device.current}
                    onPress={
                        device.current ? undefined : () => remove(device.id)
                    }
                />
            ))}
        </SettingsGroup>
    );
}
