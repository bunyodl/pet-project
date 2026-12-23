import { useIsOnline } from '@/shared/hooks/use-is-online';
import { Button } from '@/shared/ui/button';
import { OfflineDisabledButton } from '@/shared/ui/offline-disabled-button';

interface SignInSubmitButtonProps {
    loading: boolean;
    onPress: () => void;
}

export function SignInSubmitButton({ loading, onPress }: SignInSubmitButtonProps) {
    const online = useIsOnline();

    if (!online) {
        return <OfflineDisabledButton label="Sign In · needs a connection" />;
    }
    return (
        <Button size="cta" loading={loading} onPress={onPress}>
            Sign In
        </Button>
    );
}
