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
            className="h-11 px-3"
            textClassName="text-body-sm text-primary-text font-medium"
        >
            {shown ? 'Hide' : 'Show'}
        </Button>
    );
}
