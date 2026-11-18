import { cva, type VariantProps } from 'class-variance-authority';

import { Text, type TextProps } from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

// Percentage line heights are unitless here: RN ignores `leading-[140%]`.
const typographyVariants = cva('text-secondary', {
    variants: {
        variant: {
            h1: 'text-center text-2xl leading-[1.2] font-semibold',
            h2: 'pb-2 text-lg leading-[1.4] font-semibold',
            h3: 'text-base leading-none font-semibold',
            h4: 'text-lg leading-[1.4] font-semibold',
            h5: 'text-base leading-normal font-medium',
            h6: 'text-sm leading-normal font-medium',
            p: 'text-base leading-relaxed',
            small: 'text-sm leading-normal',
            span: '',
        },
    },
    defaultVariants: { variant: 'h1' },
});

type TypographyElement =
    | 'h1'
    | 'h2'
    | 'h3'
    | 'h4'
    | 'h5'
    | 'h6'
    | 'p'
    | 'small'
    | 'span';

type TypographyVariant = NonNullable<
    VariantProps<typeof typographyVariants>['variant']
>;

type TypographyProps = TextProps &
    VariantProps<typeof typographyVariants> & {
        as?: TypographyElement;
    };

const HEADING_LEVEL = { h1: 1, h2: 2, h3: 3, h4: 4, h5: 5, h6: 6 } as const;

function Typography({ className, variant, as, ...props }: TypographyProps) {
    const resolvedVariant: TypographyVariant = variant ?? as ?? 'h1';
    // Web renders `as ?? 'h1'` whatever the variant, so the role follows it.
    const element = as ?? 'h1';
    const level =
        element in HEADING_LEVEL
            ? HEADING_LEVEL[element as keyof typeof HEADING_LEVEL]
            : undefined;

    return (
        <Text
            role={level ? 'heading' : undefined}
            aria-level={level}
            className={cn(
                typographyVariants({ variant: resolvedVariant }),
                className,
            )}
            {...props}
        />
    );
}

export type { TypographyProps };
export { Typography, typographyVariants };
