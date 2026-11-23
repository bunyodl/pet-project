import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Typography } from '@/shared/ui/typography-comp';

type DetailsSectionProps = {
    title: string;
    children: ReactNode;
    className?: string;
};

export function DetailsSection({
    title,
    children,
    className,
}: DetailsSectionProps) {
    return (
        <View className={cn('gap-2.5', className)}>
            <Typography variant="card-title" role="heading" aria-level={2}>
                {title}
            </Typography>
            {children}
        </View>
    );
}
