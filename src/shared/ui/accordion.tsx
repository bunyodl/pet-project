import * as AccordionPrimitive from '@rn-primitives/accordion';
import { ChevronDown } from 'lucide-react-native';
import type * as React from 'react';
import { Pressable, View } from 'react-native';
import Animated, {
    FadeOutUp,
    LayoutAnimationConfig,
    LinearTransition,
    ReduceMotion,
    useAnimatedStyle,
    withTiming,
} from 'react-native-reanimated';

import { cn } from '@/shared/lib/class-names/cn';
import { Icon } from '@/shared/ui/icon';
import {
    TextClassContext,
    TextStateContext,
    wrapTextChildren,
} from '@/shared/ui/text';

// Rows slide to their new place over 200 ms when an item opens or closes.
function Accordion({
    children,
    ...props
}: Omit<React.ComponentProps<typeof AccordionPrimitive.Root>, 'asChild'>) {
    return (
        <LayoutAnimationConfig skipEntering>
            <AccordionPrimitive.Root
                {...(props as AccordionPrimitive.RootProps)}
                asChild
            >
                <Animated.View layout={LinearTransition.duration(200)}>
                    {children}
                </Animated.View>
            </AccordionPrimitive.Root>
        </LayoutAnimationConfig>
    );
}

function AccordionItem({
    children,
    className,
    value,
    ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
    const { value: rootValue } = AccordionPrimitive.useRootContext();
    const open = Array.isArray(rootValue)
        ? rootValue.includes(value)
        : rootValue === value;

    return (
        <AccordionPrimitive.Item
            asChild
            value={value}
            data-state={open ? 'open' : 'closed'}
            {...props}
        >
            <Animated.View
                className={cn(
                    'border-border overflow-hidden border-b',
                    className,
                )}
                layout={LinearTransition.duration(200)}
            >
                {children}
            </Animated.View>
        </AccordionPrimitive.Item>
    );
}

type AccordionTriggerProps = Omit<
    React.ComponentProps<typeof Pressable>,
    'children'
> & {
    children?: React.ReactNode;
    className?: string;
    textClassName?: string;
};

function AccordionTrigger({
    className,
    textClassName,
    children,
    disabled,
    ...props
}: AccordionTriggerProps) {
    const { isExpanded } = AccordionPrimitive.useItemContext();
    const chevronStyle = useAnimatedStyle(() => ({
        transform: [
            {
                rotate: withTiming(isExpanded ? '180deg' : '0deg', {
                    duration: 200,
                }),
            },
        ],
    }));
    const state = isExpanded ? 'open' : 'closed';

    return (
        <AccordionPrimitive.Header>
            <AccordionPrimitive.Trigger asChild disabled={disabled}>
                <Pressable
                    data-state={state}
                    disabled={disabled}
                    className={cn(
                        'flex-row items-start justify-between gap-4 py-4 active:opacity-70 disabled:opacity-50',
                        className,
                    )}
                    {...props}
                >
                    <TextStateContext.Provider value={state}>
                        <TextClassContext.Provider
                            value={cn(
                                'flex-1 text-left text-sm font-medium',
                                textClassName,
                            )}
                        >
                            {wrapTextChildren(children)}
                        </TextClassContext.Provider>
                        <Animated.View className="mt-0.5" style={chevronStyle}>
                            <Icon
                                as={ChevronDown}
                                className="text-muted-foreground size-4 shrink-0"
                            />
                        </Animated.View>
                    </TextStateContext.Provider>
                </Pressable>
            </AccordionPrimitive.Trigger>
        </AccordionPrimitive.Header>
    );
}

function AccordionContent({
    className,
    children,
    ...props
}: React.ComponentProps<typeof View> & { className?: string }) {
    const { isExpanded } = AccordionPrimitive.useItemContext();

    return (
        <TextClassContext.Provider value="text-sm">
            <AccordionPrimitive.Content asChild>
                <View
                    data-state={isExpanded ? 'open' : 'closed'}
                    className="overflow-hidden"
                    {...props}
                >
                    <Animated.View
                        exiting={FadeOutUp.duration(200).reduceMotion(
                            ReduceMotion.System,
                        )}
                        className={cn('pt-0 pb-4', className)}
                    >
                        {wrapTextChildren(children)}
                    </Animated.View>
                </View>
            </AccordionPrimitive.Content>
        </TextClassContext.Provider>
    );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
