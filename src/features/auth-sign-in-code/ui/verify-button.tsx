import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';

interface VerifyButtonProps {
    ready: boolean;
    pending: boolean;
    onPress: () => void;
}

export function VerifyButton({ ready, pending, onPress }: VerifyButtonProps) {
    const online = useIsOnline();

    if (!online) {
        return <OfflineDisabledButton label="Verify" />;
    }
    return (
        <Button disabled={!ready} loading={pending} onPress={onPress}>
            Verify
        </Button>
    );
}
