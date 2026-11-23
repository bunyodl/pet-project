import { useControllableState } from '@rn-primitives/hooks';
import * as TabsPrimitive from '@rn-primitives/tabs';
import * as React from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import {
    IconClassContext,
    TextClassContext,
    TextStateContext,
    wrapTextChildren,
} from '@/shared/ui/text';

type TabsVariant = 'underline' | 'segment';

const TabsVariantContext = React.createContext<TabsVariant>('underline');

const listClassNames = {
    underline: 'border-border gap-6 self-stretch border-b',
    segment: 'gap-[5px] self-stretch',
};

const triggerClassNames = {
    underline:
        'data-[state=active]:border-primary -mb-px h-12 gap-1.5 border-b-2 border-transparent',
    segment:
        'data-[state=active]:bg-foreground data-[state=active]:border-foreground border-border bg-background h-9 flex-1 rounded-pill border px-2',
};

const triggerTextClassNames = {
    underline:
        'text-body text-text-muted data-[state=active]:text-foreground font-medium data-[state=active]:font-semibold',
    segment:
        'text-caption text-foreground data-[state=active]:text-on-dark font-semibold',
};

type TabsProps = Omit<React.ComponentProps<typeof View>, 'children'> & {
    children?: React.ReactNode;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    variant?: TabsVariant;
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
        <TabsVariantContext.Provider value={variant}>
            <TabsPrimitive.Root
                asChild
                value={current ?? ''}
                onValueChange={setCurrent}
            >
                <View className={cn('flex-col gap-2', className)} {...props} />
            </TabsPrimitive.Root>
        </TabsVariantContext.Provider>
    );
}

function TabsList({
    className,
    ...props
}: React.ComponentProps<typeof View> & { className?: string }) {
    const variant = React.useContext(TabsVariantContext);

    return (
        <TabsPrimitive.List asChild>
            <View
                role="tablist"
                className={cn(
                    'flex-row items-center',
                    listClassNames[variant],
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
    const variant = React.useContext(TabsVariantContext);
    const state = value === tabValue ? 'active' : 'inactive';

    return (
        <TextClassContext.Provider
            value={cn(triggerTextClassNames[variant], textClassName)}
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
                                triggerClassNames[variant],
                                className,
                            )}
                            {...props}
                        >
                            {live ? (
                                <View
                                    aria-hidden
                                    className="bg-live rounded-pill size-[7px]"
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
