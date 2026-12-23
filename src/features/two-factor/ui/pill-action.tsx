import type { LucideIcon } from 'lucide-react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';

interface PillActionProps {
    label: string;
    icon: LucideIcon;
    onPress: () => void;
    'aria-label'?: string;
    className?: string;
    textClassName?: string;
}

export function PillAction({
    label,
    icon,
    onPress,
    'aria-label': ariaLabel,
    className,
    textClassName,
}: PillActionProps) {
    return (
        <Button
            variant="outline"
            shape="pill"
            size="lg"
            aria-label={ariaLabel}
            onPress={onPress}
            className={cn('gap-1.5 px-3', className)}
            textClassName={cn('text-body-sm font-semibold', textClassName)}
        >
            <Icon as={icon} className="size-[15px]" />
            {label}
        </Button>
    );
}
