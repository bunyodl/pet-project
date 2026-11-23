import type { ReactNode } from 'react';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';
import { typographyVariants } from '@/shared/ui/typography-comp';

type TypographyProps = {
    children: ReactNode;
    className?: string;
};

type TypographyH1Props = TypographyProps & {
    /** Render as a different element while keeping H1 styles (defaults to h1). */
    as?: 'h1' | 'p';
};

export function TypographyH1({
    children,
    className,
    as = 'h1',
}: TypographyH1Props) {
    return (
        <Text
            role={as === 'h1' ? 'heading' : undefined}
            aria-level={as === 'h1' ? 1 : undefined}
            className={cn(typographyVariants({ variant: 'h1' }), className)}
        >
            {children}
        </Text>
    );
}

function Heading({
    level,
    children,
    className,
}: TypographyProps & { level: 2 | 3 | 4 | 5 | 6 }) {
    return (
        <Text
            role="heading"
            aria-level={level}
            className={cn(
                typographyVariants({ variant: `h${level}` }),
                className,
            )}
        >
            {children}
        </Text>
    );
}

export function TypographyH2(props: TypographyProps) {
    return <Heading level={2} {...props} />;
}

export function TypographyH3(props: TypographyProps) {
    return <Heading level={3} {...props} />;
}

export function TypographyH4(props: TypographyProps) {
    return <Heading level={4} {...props} />;
}

export function TypographyH5(props: TypographyProps) {
    return <Heading level={5} {...props} />;
}

export function TypographyH6(props: TypographyProps) {
    return <Heading level={6} {...props} />;
}

export function TypographyP({ children, className }: TypographyProps) {
    return (
        <Text className={cn(typographyVariants({ variant: 'p' }), className)}>
            {children}
        </Text>
    );
}

export function TypographySmall({ children, className }: TypographyProps) {
    return (
        <Text
            className={cn(typographyVariants({ variant: 'small' }), className)}
        >
            {children}
        </Text>
    );
}

export function TypographySpan({ children, className }: TypographyProps) {
    return (
        <Text
            className={cn(typographyVariants({ variant: 'span' }), className)}
        >
            {children}
        </Text>
    );
}
