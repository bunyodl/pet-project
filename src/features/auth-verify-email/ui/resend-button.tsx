import { Button } from '@/shared/ui/button';

import { formatCountdown } from '../lib/resend-countdown';

type ResendButtonProps = {
    seconds: number;
    loading: boolean;
    onPress: () => void;
};

export function ResendButton({ seconds, loading, onPress }: ResendButtonProps) {
    const waiting = seconds > 0;

    return (
        <Button
            variant="link"
            disabled={waiting}
            loading={loading}
            className="h-12 w-full opacity-100"
            textClassName={
                waiting
                    ? 'text-body text-text-muted font-medium'
                    : 'text-body text-primary-text font-medium'
            }
            onPress={onPress}
        >
            {waiting
                ? `Resend link in ${formatCountdown(seconds)}`
                : 'Resend link'}
        </Button>
    );
}
