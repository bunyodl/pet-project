import { ChevronRight } from 'lucide-react-native';
import type * as React from 'react';
import { Pressable, View, type ViewProps } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import {
    IconClassContext,
    Text,
    TextClassContext,
    type TextProps,
    wrapTextChildren,
} from '@/shared/ui/text';

type WithClassName<T> = T & { className?: string };

function Breadcrumb(props: ViewProps) {
    return <View role="navigation" aria-label="breadcrumb" {...props} />;
}

function BreadcrumbList({ className, ...props }: WithClassName<ViewProps>) {
    return (
        <TextClassContext.Provider value="text-sm text-muted-foreground">
            <View
                className={cn(
                    'flex-row flex-wrap items-center gap-1.5',
                    className,
                )}
                {...props}
            />
        </TextClassContext.Provider>
    );
}

function BreadcrumbItem({ className, ...props }: WithClassName<ViewProps>) {
    return (
        <View
            className={cn('flex-row items-center gap-1.5', className)}
            {...props}
        />
    );
}

// Text is 20px high: the slop makes the touch area 44pt.
function BreadcrumbLink({
    className,
    textClassName,
    children,
    ...props
}: WithClassName<Omit<React.ComponentProps<typeof Pressable>, 'children'>> & {
    textClassName?: string;
    children?: React.ReactNode;
}) {
    return (
        <Pressable
            role="link"
            hitSlop={{ top: 12, bottom: 12 }}
            className={cn('active:opacity-70', className)}
            {...props}
        >
            {wrapTextChildren(children, { className: textClassName })}
        </Pressable>
    );
}

function BreadcrumbPage({ className, ...props }: TextProps) {
    return (
        <Text
            role="link"
            aria-disabled
            aria-current="page"
            className={cn('text-foreground font-normal', className)}
            {...props}
        />
    );
}

function BreadcrumbSeparator({
    children,
    className,
    ...props
}: WithClassName<ViewProps>) {
    return (
        <IconClassContext.Provider value="size-3.5">
            <View
                role="presentation"
                aria-hidden
                className={className}
                {...props}
            >
                {children ?? <Icon as={ChevronRight} />}
            </View>
        </IconClassContext.Provider>
    );
}

export {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
};
