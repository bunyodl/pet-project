import { LOGO_MARKS, type LogoVariant } from '@/shared/config/kit/logo';

interface LogoProps {
    // The blue G on light grounds, the white G on dark, the word mark rarely.
    variant: LogoVariant;
    height?: number;
    'aria-label'?: string;
}

function Logo({ variant, height, 'aria-label': label = 'Greyball' }: LogoProps) {
    const { Mark, height: defaultHeight } = LOGO_MARKS[variant];

    return <Mark height={height ?? defaultHeight} aria-label={label} />;
}

export type { LogoProps };
export { Logo };
