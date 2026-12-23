import { cn } from '@/shared/lib/class-names/cn';
import { Progress } from '@/shared/ui/progress';

import { useEntranceStyle } from '../../model/hooks/use-entrance-style';

const GROW_FROM_LEFT = { transformOrigin: 'left' };

interface WrappedBarProps {
    percent: number;
    delay: number;
    className?: string;
    fillClassName?: string;
}

export function WrappedBar({ percent, delay, className, fillClassName }: WrappedBarProps) {
    const grow = useEntranceStyle('grow', delay);

    return (
        <Progress
            value={percent}
            className={cn('bg-on-dark/15 h-2 rounded-xs', className)}
            indicatorClassName={cn('bg-on-dark rounded-none', fillClassName)}
            indicatorStyle={[GROW_FROM_LEFT, grow]}
        />
    );
}
