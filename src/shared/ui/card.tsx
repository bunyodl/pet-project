import * as React from 'react';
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

// Web is a two-row grid, so a title-only header keeps an empty 8px row.
function CardHeader({ className, children, ...props }: CardProps) {
    return (
        <View
            className={cn(
                'flex-col gap-2 px-6',
                React.Children.count(children) === 1 && 'pb-2',
                className,
            )}
            {...props}
        >
            {children}
        </View>
    );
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
