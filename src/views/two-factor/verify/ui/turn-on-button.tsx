import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';

const LABEL = 'Turn On Two-Factor';

interface TurnOnButtonProps {
    ready: boolean;
    pending: boolean;
    onPress: () => void;
}

export function TurnOnButton({ ready, pending, onPress }: TurnOnButtonProps) {
    const online = useIsOnline();

    if (!online) {
        return <OfflineDisabledButton label={LABEL} />;
    }
    return (
        <Button disabled={!ready} loading={pending} onPress={onPress}>
            {LABEL}
        </Button>
    );
}
