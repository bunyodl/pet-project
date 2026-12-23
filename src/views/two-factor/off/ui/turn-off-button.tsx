import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';

const LABEL = 'Turn Off Two-Factor';

interface TurnOffButtonProps {
    pending: boolean;
    onPress: () => void;
}

export function TurnOffButton({ pending, onPress }: TurnOffButtonProps) {
    const online = useIsOnline();

    if (!online) {
        return <OfflineDisabledButton label={LABEL} />;
    }
    return (
        <Button variant="danger" loading={pending} onPress={onPress}>
            {LABEL}
        </Button>
    );
}
