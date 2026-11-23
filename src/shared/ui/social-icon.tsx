import { PlaceholderLogo } from '@/shared/assets/svg/placeholder-logo';
import { SocialFacebook } from '@/shared/assets/svg/social-facebook';
import { SocialInstagram } from '@/shared/assets/svg/social-instagram';
import { SocialTickets } from '@/shared/assets/svg/social-tickets';
import { SocialTiktok } from '@/shared/assets/svg/social-tiktok';
import { SocialWebsite } from '@/shared/assets/svg/social-website';
import { SocialX } from '@/shared/assets/svg/social-x';
import { SocialYoutube } from '@/shared/assets/svg/social-youtube';
import type { SvgAsset } from '@/shared/assets/svg/types';
import type { SocialIconName } from '@/shared/lib/social/get-social-icon';

const ICONS: Record<SocialIconName, SvgAsset> = {
    facebook: SocialFacebook,
    instagram: SocialInstagram,
    x: SocialX,
    youtube: SocialYoutube,
    tiktok: SocialTiktok,
    tickets: SocialTickets,
    website: SocialWebsite,
    placeholder: PlaceholderLogo,
};

type SocialIconProps = {
    name: SocialIconName;
    size?: number;
    'aria-label'?: string;
};

/** Usage: `<SocialIcon name={getSocialIcon(platform)} />`. */
export function SocialIcon({
    name,
    size = 24,
    'aria-label': ariaLabel,
}: SocialIconProps) {
    const Asset = ICONS[name];
    return <Asset width={size} aria-label={ariaLabel} />;
}
