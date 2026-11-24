import { useControllableState } from '@rn-primitives/hooks';
import * as TabsPrimitive from '@rn-primitives/tabs';
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import * as styles from '@/shared/ui/tabs-variants';
import {
    IconClassContext,
    TextClassContext,
    TextStateContext,
    wrapTextChildren,
} from '@/shared/ui/text';

type TabsProps = Omit<React.ComponentProps<typeof View>, 'children'> & {
    children?: React.ReactNode;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    variant?: styles.TabsVariant;
    className?: string;
};

function Tabs({
    className,
    value,
    defaultValue,
    onValueChange,
    variant = 'underline',
    ...props
}: TabsProps) {
    const [current, setCurrent] = useControllableState({
        prop: value,
        defaultProp: defaultValue,
        onChange: onValueChange,
    });

    return (
        <styles.TabsVariantContext.Provider value={variant}>
            <TabsPrimitive.Root
                asChild
                value={current ?? ''}
                onValueChange={setCurrent}
            >
                <View className={cn('flex-col gap-2', className)} {...props} />
            </TabsPrimitive.Root>
        </styles.TabsVariantContext.Provider>
    );
}

function TabsList({
    className,
    ...props
}: React.ComponentProps<typeof View> & { className?: string }) {
    const variant = React.useContext(styles.TabsVariantContext);

    return (
        <TabsPrimitive.List asChild>
            <View
                role="tablist"
                className={cn(
                    'flex-row items-center',
                    styles.listClassNames[variant],
                    className,
                )}
                {...props}
            />
        </TabsPrimitive.List>
    );
}

type TabsTriggerProps = Omit<
    React.ComponentProps<typeof Pressable>,
    'children'
> & {
    value: string;
    children?: React.ReactNode;
    className?: string;
    textClassName?: string;
    live?: boolean;
};

function TabsTrigger({
    className,
    textClassName,
    children,
    value: tabValue,
    disabled,
    live,
    ...props
}: TabsTriggerProps) {
    const { value } = TabsPrimitive.useRootContext();
    const variant = React.useContext(styles.TabsVariantContext);
    const state = value === tabValue ? 'active' : 'inactive';

    return (
        <TextClassContext.Provider
            value={cn(styles.triggerTextClassNames[variant], textClassName)}
        >
            <IconClassContext.Provider value="size-4">
                <TextStateContext.Provider value={state}>
                    <TabsPrimitive.Trigger
                        asChild
                        value={tabValue}
                        disabled={disabled}
                    >
                        <Pressable
                            data-state={state}
                            disabled={disabled}
                            hitSlop={variant === 'segment' ? 4 : undefined}
                            className={cn(
                                'flex-row items-center justify-center disabled:opacity-50',
                                styles.triggerClassNames[variant],
                                className,
                            )}
                            {...props}
                        >
                            {live ? (
                                <View
                                    aria-hidden
                                    className="bg-destructive rounded-pill size-2"
                                />
                            ) : null}
                            {wrapTextChildren(children, { numberOfLines: 1 })}
                        </Pressable>
                    </TabsPrimitive.Trigger>
                </TextStateContext.Provider>
            </IconClassContext.Provider>
        </TextClassContext.Provider>
    );
}

function TabsContent({
    className,
    value,
    ...props
}: React.ComponentProps<typeof View> & { value: string }) {
    return (
        <TabsPrimitive.Content asChild value={value}>
            <View className={cn('flex-1', className)} {...props} />
        </TabsPrimitive.Content>
    );
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
