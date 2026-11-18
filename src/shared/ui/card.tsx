import type * as React from 'react';
import { View } from 'react-native';

import { TextClassContext, wrapTextChildren } from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

type CardProps = React.ComponentProps<typeof View> & {
    className?: string;
};

function Card({ className, ...props }: CardProps) {
    return (
        <TextClassContext.Provider value="text-card-foreground">
            <View
                className={cn(
                    'border-border bg-card flex-col gap-6 rounded-xl border py-6 shadow-sm',
                    className,
                )}
                {...props}
            />
        </TextClassContext.Provider>
    );
}

function CardHeader({ className, ...props }: CardProps) {
    return <View className={cn('flex-col gap-2 px-6', className)} {...props} />;
}

function CardTitle({
    className,
    textClassName,
    children,
    ...props
}: CardProps & { textClassName?: string }) {
    return (
        <View className={className} {...props}>
            {wrapTextChildren(children, {
                className: cn('leading-none font-semibold', textClassName),
            })}
        </View>
    );
}

function CardContent({ className, ...props }: CardProps) {
    return <View className={cn('px-6', className)} {...props} />;
}

export { Card, CardContent, CardHeader, CardTitle };
