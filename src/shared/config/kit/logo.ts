import { GreyballGlyph } from '@/shared/assets/svg/greyball-glyph';
import { GreyballLogo } from '@/shared/assets/svg/greyball-logo';
import { GreyballWhite } from '@/shared/assets/svg/greyball-white';
import type { SvgAsset } from '@/shared/assets/svg/types';

export type LogoVariant = 'g' | 'white-g' | 'wordmark';

export const LOGO_MARKS: Record<LogoVariant, { Mark: SvgAsset; height: number }> = {
    g: { Mark: GreyballGlyph, height: 40 },
    'white-g': { Mark: GreyballWhite, height: 40 },
    wordmark: { Mark: GreyballLogo, height: 22 },
};
