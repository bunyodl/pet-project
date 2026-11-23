import { Button } from '@/shared/ui/button';

type GateButtonProps = {
    label: string;
    onPress: () => void;
    className?: string;
};

export function OutlineButton({ label, onPress, className }: GateButtonProps) {
    return (
        <Button
            variant="outline"
            shape="default"
            className={className ? `rounded-lg ${className}` : 'rounded-lg'}
            textClassName="text-body font-medium"
            onPress={onPress}
        >
            {label}
        </Button>
    );
}

export function DismissButton({ label, onPress }: GateButtonProps) {
    return (
        <Button
            variant="text"
            shape="default"
            className="h-11"
            textClassName="text-body text-text-secondary font-medium"
            onPress={onPress}
        >
            {label}
        </Button>
    );
}
