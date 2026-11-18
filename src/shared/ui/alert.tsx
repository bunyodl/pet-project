import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';
import { View } from 'react-native';

import { Icon, type IconProps } from '@/shared/ui/icon';
import { TextClassContext, wrapTextChildren } from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

const alertVariants = cva(
    'relative w-full flex-row items-start gap-x-3 rounded-lg border px-4 py-3',
    {
        variants: {
            variant: {
                default: 'border-border bg-card',
                destructive: 'bg-destructive/10 border-0',
                error: 'bg-destructive/10 border-0',
                success: 'bg-success/80 border-0',
            },
        },
        defaultVariants: { variant: 'default' },
    },
);

type AlertVariant = NonNullable<VariantProps<typeof alertVariants>['variant']>;

// Native text does not inherit: title colour goes down by context, the
// description's own colour by the variant context below.
const TITLE_TEXT: Record<AlertVariant, string> = {
    default: 'text-card-foreground',
    destructive: 'text-destructive',
    error: 'text-destructive',
    success: 'text-success-foreground',
};
const DESCRIPTION_TEXT: Record<AlertVariant, string> = {
    default: 'text-muted-foreground',
    destructive: 'text-destructive/90',
    error: 'text-destructive/90',
    success: 'text-success-foreground/90',
};
const LIVE_REGION = {
    polite: 'polite',
    assertive: 'assertive',
    off: 'none',
} as const;

const AlertVariantContext = React.createContext<AlertVariant>('default');

type AlertProps = React.ComponentProps<typeof View> &
    VariantProps<typeof alertVariants> & {
        icon?: IconProps['as'];
        'aria-live'?: keyof typeof LIVE_REGION;
    };

function Alert({
    variant = 'default',
    icon,
    className,
    children,
    'aria-live': ariaLive,
    ...props
}: AlertProps) {
    const kind = variant ?? 'default';

    return (
        <AlertVariantContext.Provider value={kind}>
            <TextClassContext.Provider value={TITLE_TEXT[kind]}>
                <View
                    role="alert"
                    accessibilityLiveRegion={
                        ariaLive ? LIVE_REGION[ariaLive] : undefined
                    }
                    className={cn(alertVariants({ variant: kind }), className)}
                    {...props}
                >
                    {icon ? (
                        <Icon as={icon} className="mt-0.5 size-4 shrink-0" />
                    ) : null}
                    <View className="flex-1 gap-y-0.5">{children}</View>
                </View>
            </TextClassContext.Provider>
        </AlertVariantContext.Provider>
    );
}

type AlertPartProps = React.ComponentProps<typeof View> & {
    textClassName?: string;
};

function AlertTitle({
    className,
    textClassName,
    children,
    ...props
}: AlertPartProps) {
    return (
        <View className={cn('min-h-4', className)} {...props}>
            {wrapTextChildren(children, {
                numberOfLines: 1,
                className: cn(
                    'text-sm font-medium tracking-tight',
                    textClassName,
                ),
            })}
        </View>
    );
}

function AlertDescription({
    className,
    textClassName,
    children,
    ...props
}: AlertPartProps) {
    const kind = React.useContext(AlertVariantContext);

    return (
        <TextClassContext.Provider
            value={cn(
                'text-sm leading-relaxed',
                DESCRIPTION_TEXT[kind],
                textClassName,
            )}
        >
            <View className={cn('items-start gap-1', className)} {...props}>
                {wrapTextChildren(children)}
            </View>
        </TextClassContext.Provider>
    );
}

export { Alert, AlertDescription, AlertTitle, alertVariants };
