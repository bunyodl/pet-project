import { Button } from '@/shared/ui/button';

interface DismissButtonProps {
    label: string;
    onPress: () => void;
}

export function DismissButton({ label, onPress }: DismissButtonProps) {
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
