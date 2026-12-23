import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/class-names/cn';
import { Card } from '@/shared/ui/card';

import { WrappedEntrance } from './wrapped-entrance';

interface WrappedStatCardProps {
    delay: number;
    className?: string;
    children: ReactNode;
}

export function WrappedStatCard({ delay, className, children }: WrappedStatCardProps) {
    return (
        <WrappedEntrance kind="rise" delay={delay}>
            <Card variant="on-navy" className={cn('greyball-tile-border', className)}>
                {children}
            </Card>
        </WrappedEntrance>
    );
}
