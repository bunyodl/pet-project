import { useControllableState } from '@rn-primitives/hooks';
import * as TabsPrimitive from '@rn-primitives/tabs';
import type * as React from 'react';
import { Pressable, View } from 'react-native';

import {
    IconClassContext,
    TextClassContext,
    TextStateContext,
    wrapTextChildren,
} from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

// Every part renders the primitive with `asChild` around its own View /
// Pressable, so the Uniwind className reaches the element on native and web.

type TabsProps = Omit<React.ComponentProps<typeof View>, 'children'> & {
    children?: React.ReactNode;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    className?: string;
};

// The native primitive is controlled only: this holds the value when the
// caller passes none.
function Tabs({
    className,
    value,
    defaultValue,
    onValueChange,
    ...props
}: TabsProps) {
    const [current, setCurrent] = useControllableState({
        prop: value,
        defaultProp: defaultValue,
        onChange: onValueChange,
    });

    return (
        <TabsPrimitive.Root
            asChild
            value={current ?? ''}
            onValueChange={setCurrent}
        >
            <View className={cn('flex-col gap-2', className)} {...props} />
        </TabsPrimitive.Root>
    );
}

function TabsList({
    className,
    ...props
}: React.ComponentProps<typeof View> & { className?: string }) {
    return (
        <TabsPrimitive.List asChild>
            <View
                role="tablist"
                className={cn(
                    'bg-muted h-9 flex-row items-center justify-center self-start rounded-lg p-[3px]',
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
};

function TabsTrigger({
    className,
    textClassName,
    children,
    value: tabValue,
    disabled,
    ...props
}: TabsTriggerProps) {
    const { value } = TabsPrimitive.useRootContext();
    const state = value === tabValue ? 'active' : 'inactive';

    return (
        <TextClassContext.Provider
            value={cn(
                'text-foreground data-[state=active]:text-primary-foreground text-sm font-medium',
                textClassName,
            )}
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
                            className={cn(
                                'data-[state=active]:bg-primary flex-1 flex-row items-center justify-center gap-1.5 self-stretch rounded-md border border-transparent px-2 py-1 disabled:opacity-50',
                                className,
                            )}
                            {...props}
                        >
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
