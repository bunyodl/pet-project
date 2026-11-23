import * as DropdownMenuPrimitive from '@rn-primitives/dropdown-menu';
import * as React from 'react';
import {
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    View,
} from 'react-native';
import { FadeIn, ReduceMotion } from 'react-native-reanimated';

import { cn } from '@/shared/lib/class-names/cn';
import { FullWindowOverlay } from '@/shared/ui/dialog';
import { Icon } from '@/shared/ui/icon';
import { NativeOnlyAnimatedView } from '@/shared/ui/native-only-animated-view';
import { useFloatingFit } from '@/shared/ui/popover';
import {
    IconClassContext,
    TextClassContext,
    wrapTextChildren,
} from '@/shared/ui/text';

// Based on React Native Reusables' Uniwind dropdown menu: only the parts the
// phone layout uses (no label, checkbox / radio items, shortcut, sub-menus).

const DropdownMenu = DropdownMenuPrimitive.Root;
const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

type DropdownMenuContentProps = Omit<
    React.ComponentProps<typeof DropdownMenuPrimitive.Content>,
    'asChild' | 'children'
> & { className?: string; portalHost?: string; children?: React.ReactNode };

// Radix's default align is `center` (the native primitive's is `start`).
function DropdownMenuContent({
    className,
    align = 'center',
    side,
    sideOffset = 4,
    portalHost,
    children,
    ...props
}: DropdownMenuContentProps) {
    const { triggerPosition, contentLayout } =
        DropdownMenuPrimitive.useRootContext() as Partial<
            ReturnType<typeof DropdownMenuPrimitive.useRootContext>
        >;
    const fit = useFloatingFit(
        triggerPosition,
        contentLayout,
        side,
        sideOffset,
    );

    return (
        <DropdownMenuPrimitive.Portal hostName={portalHost}>
            <FullWindowOverlay>
                <DropdownMenuPrimitive.Overlay asChild>
                    <NativeOnlyAnimatedView
                        as="Pressable"
                        entering={FadeIn.reduceMotion(ReduceMotion.System)}
                        style={Platform.select({
                            native: StyleSheet.absoluteFill,
                        })}
                    >
                        <TextClassContext.Provider value="text-popover-foreground">
                            <DropdownMenuPrimitive.Content
                                asChild
                                align={align}
                                side={fit.side}
                                sideOffset={sideOffset}
                                insets={fit.insets}
                                style={{ maxHeight: fit.maxHeight }}
                                {...props}
                            >
                                <View
                                    className={cn(
                                        'border-border bg-popover min-w-[8rem] rounded-md border shadow-md',
                                        Platform.select({
                                            web: 'max-h-(--radix-dropdown-menu-content-available-height)',
                                        }),
                                        className,
                                    )}
                                >
                                    {/* Padding inside the scroll area, so a
                                        separator's -mx-1 reaches the edges. */}
                                    <ScrollView
                                        keyboardShouldPersistTaps="handled"
                                        contentContainerClassName="p-1"
                                    >
                                        {children}
                                    </ScrollView>
                                </View>
                            </DropdownMenuPrimitive.Content>
                        </TextClassContext.Provider>
                    </NativeOnlyAnimatedView>
                </DropdownMenuPrimitive.Overlay>
            </FullWindowOverlay>
        </DropdownMenuPrimitive.Portal>
    );
}

// Web `[&_svg]:text-muted-foreground`: an icon child takes the icon colour,
// not the item's text colour (kit Icon prefers the text context's).
function colourIcons(children: React.ReactNode, iconClass: string) {
    return React.Children.map(children, child =>
        React.isValidElement(child) && child.type === Icon ? (
            <TextClassContext.Provider value={iconClass}>
                {child}
            </TextClassContext.Provider>
        ) : (
            child
        ),
    );
}

type DropdownMenuItemProps = Omit<
    React.ComponentProps<typeof DropdownMenuPrimitive.Item>,
    'asChild' | 'children'
> & {
    variant?: 'default' | 'destructive';
    inset?: boolean;
    className?: string;
    textClassName?: string;
    children?: React.ReactNode;
};

function DropdownMenuItem({
    variant = 'default',
    inset,
    disabled,
    closeOnPress = true,
    className,
    textClassName,
    children,
    ...props
}: DropdownMenuItemProps) {
    const destructive = variant === 'destructive';
    const iconClass = cn(
        'size-4',
        destructive ? 'text-destructive' : 'text-muted-foreground',
    );

    return (
        <TextClassContext.Provider
            value={cn(
                'text-popover-foreground text-sm',
                destructive && 'text-destructive',
                textClassName,
            )}
        >
            <IconClassContext.Provider value={iconClass}>
                <DropdownMenuPrimitive.Item
                    asChild
                    disabled={disabled}
                    closeOnPress={closeOnPress}
                    {...props}
                >
                    <Pressable
                        role="menuitem"
                        disabled={disabled}
                        className={cn(
                            'active:bg-accent flex-row items-center gap-2 rounded-sm px-2 py-1.5',
                            destructive && 'active:bg-destructive/10',
                            inset && 'pl-8',
                            disabled && 'opacity-50',
                            className,
                        )}
                    >
                        {colourIcons(wrapTextChildren(children), iconClass)}
                    </Pressable>
                </DropdownMenuPrimitive.Item>
            </IconClassContext.Provider>
        </TextClassContext.Provider>
    );
}

function DropdownMenuSeparator({
    className,
    ...props
}: Omit<
    React.ComponentProps<typeof DropdownMenuPrimitive.Separator>,
    'asChild'
> & { className?: string }) {
    return (
        <DropdownMenuPrimitive.Separator asChild {...props}>
            <View className={cn('bg-border -mx-1 my-1 h-px', className)} />
        </DropdownMenuPrimitive.Separator>
    );
}

export {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
};
