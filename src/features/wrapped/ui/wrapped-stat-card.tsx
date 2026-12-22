import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/class-names/cn';
import { Card } from '@/shared/ui/card';

import { WrappedEntrance } from './wrapped-entrance';

type WrappedStatCardProps = {
    delay: number;
    className?: string;
    children: ReactNode;
};

export function WrappedStatCard({
    delay,
    className,
    children,
}: WrappedStatCardProps) {
    return (
        <WrappedEntrance kind="rise" delay={delay}>
            <Card
                variant="dark"
                className={cn(
                    'bg-on-dark/10 border-on-dark/14 greyball-tile-border border',
                    className,
                )}
            >
                {children}
            </Card>
        </WrappedEntrance>
    );
}
