import { Button } from '@/shared/ui/button';
import { cn } from '@/shared/utils/cn';

type BoutPredictButtonProps = {
    label: string;
    onPress?: () => void;
    outline?: boolean;
};

function BoutPredictButton({
    label,
    onPress,
    outline,
}: BoutPredictButtonProps) {
    return (
        <Button
            shape="pill"
            variant={outline ? 'outline' : 'default'}
            onPress={onPress}
            className={cn(
                'w-full',
                outline ? 'border-primary h-9 bg-transparent' : 'h-11',
            )}
            textClassName={cn(
                'text-caption font-semibold',
                outline ? 'text-primary-text' : 'text-on-dark',
            )}
        >
            {label}
        </Button>
    );
}

export { BoutPredictButton };
