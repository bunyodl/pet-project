import type { ReactNode } from 'react';

import { Badge } from '@/shared/ui/badge';

interface StatusBadgeProps {
    children: ReactNode;
    className?: string;
}

export function StatusBadge({ children, className }: StatusBadgeProps) {
    return (
        <Badge
            variant="destructive"
            className={className}
            textClassName="font-semibold"
        >
            {children}
        </Badge>
    );
}
