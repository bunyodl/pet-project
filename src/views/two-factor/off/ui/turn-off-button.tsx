import { TURN_OFF_LABEL } from '@/views/two-factor/off/config/off-copy';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';

interface TurnOffButtonProps {
    pending: boolean;
    onPress: () => void;
}

export function TurnOffButton({ pending, onPress }: TurnOffButtonProps) {
    const online = useIsOnline();

    if (!online) {
        return <OfflineDisabledButton label={TURN_OFF_LABEL} />;
    }
    return (
        <Button variant="danger" loading={pending} onPress={onPress}>
            {TURN_OFF_LABEL}
        </Button>
    );
}
