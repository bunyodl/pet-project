import { TURN_ON_LABEL } from '@/views/two-factor/verify/config/verify-copy';

import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';

interface TurnOnButtonProps {
    ready: boolean;
    pending: boolean;
    onPress: () => void;
}

export function TurnOnButton({ ready, pending, onPress }: TurnOnButtonProps) {
    const online = useIsOnline();

    if (!online) {
        return <OfflineDisabledButton label={TURN_ON_LABEL} />;
    }
    return (
        <Button disabled={!ready} loading={pending} onPress={onPress}>
            {TURN_ON_LABEL}
        </Button>
    );
}
