import { Button } from '@/shared/ui/button';

type ShowPasswordButtonProps = { shown: boolean; onToggle: () => void };

export function ShowPasswordButton({
    shown,
    onToggle,
}: ShowPasswordButtonProps) {
    return (
        <Button
            variant="ghost"
            shape="default"
            aria-label={shown ? 'Hide password' : 'Show password'}
            onPress={onToggle}
            className="absolute top-1 right-1 h-11 px-3"
            textClassName="text-body-sm text-primary-text font-medium"
        >
            {shown ? 'Hide' : 'Show'}
        </Button>
    );
}
