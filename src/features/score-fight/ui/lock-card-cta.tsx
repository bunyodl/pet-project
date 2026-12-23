import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

interface LockCardCtaProps {
    label: string;
    ready: boolean;
    online: boolean;
    loading: boolean;
    onPress: () => void;
    ref?: FocusTarget;
}

export function LockCardCta({ label, ready, online, loading, onPress, ref }: LockCardCtaProps) {
    if (!online) {
        return <OfflineDisabledButton label={label} className="h-14" />;
    }

    return (
        <Button ref={ref} size="cta" disabled={!ready} loading={loading} onPress={onPress}>
            {label}
        </Button>
    );
}
