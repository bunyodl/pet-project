import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

interface LockInButtonProps {
    label: string;
    ready: boolean;
    pending: boolean;
    onPress: () => void;
    ref?: FocusTarget;
}

export function LockInButton({ label, ready, pending, onPress, ref }: LockInButtonProps) {
    const online = useIsOnline();

    if (!online) {
        return <OfflineDisabledButton label="Predict · needs a connection" />;
    }

    return (
        <Button ref={ref} size="cta" disabled={!ready} loading={pending} onPress={onPress}>
            {label}
        </Button>
    );
}
