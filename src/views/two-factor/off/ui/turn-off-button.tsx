import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';

const LABEL = 'Turn Off Two-Factor';

type TurnOffButtonProps = {
    ready: boolean;
    pending: boolean;
    onPress: () => void;
};

export function TurnOffButton({ ready, pending, onPress }: TurnOffButtonProps) {
    const online = useIsOnline();

    if (!online) return <OfflineDisabledButton label={LABEL} />;
    return (
        <Button
            variant="danger"
            disabled={!ready}
            loading={pending}
            onPress={onPress}
        >
            {LABEL}
        </Button>
    );
}
