import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';

type LockInButtonProps = {
    label: string;
    ready: boolean;
    pending: boolean;
    onPress: () => void;
};

export function LockInButton({
    label,
    ready,
    pending,
    onPress,
}: LockInButtonProps) {
    const online = useIsOnline();

    if (!online) {
        return <OfflineDisabledButton label="Predict · needs a connection" />;
    }

    return (
        <Button
            size="cta"
            disabled={!ready}
            loading={pending}
            onPress={onPress}
        >
            {label}
        </Button>
    );
}
