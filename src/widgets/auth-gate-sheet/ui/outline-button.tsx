import { cn } from '@/shared/lib/class-names/cn';
import { Button } from '@/shared/ui/button';

type OutlineButtonProps = {
    label: string;
    onPress: () => void;
    className?: string;
};

export function OutlineButton({
    label,
    onPress,
    className,
}: OutlineButtonProps) {
    return (
        <Button
            variant="outline"
            shape="default"
            className={cn('h-12 rounded-lg', className)}
            textClassName="text-body font-medium"
            onPress={onPress}
        >
            {label}
        </Button>
    );
}
