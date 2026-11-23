import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/shared/lib/class-names/cn';
import { Text, type TextProps } from '@/shared/ui/text';

// The kit's type styles; the weight is a face class, size and line height
// come from the `text-*` type class in global.css.
const kitStyles = {
    display: 'text-display font-bold',
    title: 'text-title font-bold',
    'page-title': 'text-page-title font-semibold',
    section: 'text-section font-semibold',
    'card-title': 'text-card-title font-semibold',
    'label-caps': 'text-label-caps text-text-muted font-semibold uppercase',
    'body-lg': 'text-body-lg font-normal',
    body: 'text-body font-normal',
    'body-sm': 'text-body-sm font-normal',
    caption: 'text-caption font-normal',
    micro: 'text-micro font-semibold',
    'tab-label': 'text-tab-label font-semibold',
    'number-hero': 'text-number-hero font-display',
    'number-xl': 'text-number-xl font-display',
    'number-lg': 'text-number-lg font-display',
    'number-split': 'text-number-split font-display',
    'number-md': 'text-number-md font-display',
    'number-cell': 'text-number-cell font-display',
    'number-sm': 'text-number-sm font-display',
};

// The web heading scale current screens still use; goes with the last one.
const legacyStyles = {
    h1: 'text-secondary text-center text-2xl leading-[1.2] font-semibold',
    h2: 'text-secondary pb-2 text-lg leading-[1.4] font-semibold',
    h3: 'text-secondary text-base leading-none font-semibold',
    h4: 'text-secondary text-lg leading-[1.4] font-semibold',
    h5: 'text-secondary text-base leading-normal font-medium',
    h6: 'text-secondary text-sm leading-normal font-medium',
    p: 'text-secondary text-base leading-relaxed',
    small: 'text-secondary text-sm leading-normal',
    span: 'text-secondary',
};

const typographyVariants = cva('', {
    variants: { variant: { ...kitStyles, ...legacyStyles } },
    defaultVariants: { variant: 'h1' },
});

type LegacyElement = keyof typeof legacyStyles;

type TypographyProps = TextProps &
    VariantProps<typeof typographyVariants> & {
        as?: LegacyElement;
    };

const HEADING_LEVEL = { h1: 1, h2: 2, h3: 3, h4: 4, h5: 5, h6: 6 } as const;

function Typography({ className, variant, as, ...props }: TypographyProps) {
    const kitVariant = variant != null && !(variant in legacyStyles);
    // Legacy variants render as `as ?? 'h1'` like the web; kit styles are
    // plain text unless `as` says it is a heading.
    const element = as ?? (kitVariant ? undefined : 'h1');
    const level =
        element && element in HEADING_LEVEL
            ? HEADING_LEVEL[element as keyof typeof HEADING_LEVEL]
            : undefined;

    return (
        <Text
            role={level ? 'heading' : undefined}
            aria-level={level}
            className={cn(
                typographyVariants({ variant: variant ?? as ?? 'h1' }),
                className,
            )}
            {...props}
        />
    );
}

export type { TypographyProps };
export { Typography, typographyVariants };
