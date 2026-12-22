import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';

type LockCardCtaProps = {
    label: string;
    ready: boolean;
    online: boolean;
    loading: boolean;
    onPress: () => void;
};

export function LockCardCta({
    label,
    ready,
    online,
    loading,
    onPress,
}: LockCardCtaProps) {
    if (!online) {
        return <OfflineDisabledButton label={label} className="h-14" />;
    }

    return (
        <Button
            size="cta"
            disabled={!ready}
            loading={loading}
            onPress={onPress}
        >
            {label}
        </Button>
    );
}
