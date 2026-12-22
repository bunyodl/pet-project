import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';
import { Text } from '@/shared/ui/text';

type LockCtaProps = {
    label: string;
    ready: boolean;
    editable: boolean;
    online: boolean;
    loading: boolean;
    onLock: () => void;
};

export function LockCta({
    label,
    ready,
    editable,
    online,
    loading,
    onLock,
}: LockCtaProps) {
    if (!editable) {
        return (
            <Text className="text-caption text-text-muted text-center">
                The next round has started. This round is locked.
            </Text>
        );
    }
    if (!online)
        return <OfflineDisabledButton label={label} className="h-14" />;

    return (
        <Button size="cta" disabled={!ready} loading={loading} onPress={onLock}>
            {label}
        </Button>
    );
}
