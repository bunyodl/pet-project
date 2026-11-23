import { GreyballGlyph } from '@/shared/assets/svg/greyball-glyph';
import { GreyballLogo } from '@/shared/assets/svg/greyball-logo';
import { GreyballWhite } from '@/shared/assets/svg/greyball-white';
import type { SvgAsset } from '@/shared/assets/svg/types';

type LogoVariant = 'g' | 'white-g' | 'wordmark';

// The blue G on light grounds, the white G on dark, the word mark rarely.
const MARKS: Record<LogoVariant, { Mark: SvgAsset; height: number }> = {
    g: { Mark: GreyballGlyph, height: 40 },
    'white-g': { Mark: GreyballWhite, height: 40 },
    wordmark: { Mark: GreyballLogo, height: 22 },
};

type LogoProps = {
    variant: LogoVariant;
    height?: number;
    'aria-label'?: string;
};

function Logo({
    variant,
    height,
    'aria-label': label = 'Greyball',
}: LogoProps) {
    const { Mark, height: defaultHeight } = MARKS[variant];

    return <Mark height={height ?? defaultHeight} aria-label={label} />;
}

export type { LogoProps };
export { Logo };
