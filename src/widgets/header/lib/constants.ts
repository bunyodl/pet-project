import type { Href } from 'expo-router';

import { SocialInstagram } from '@/shared/assets/svg/social-instagram';
import { SocialX } from '@/shared/assets/svg/social-x';
import type { SvgAsset } from '@/shared/assets/svg/types';

export interface MenuLink {
    href: Href;
    label: string;
}

export interface MenuSocialLink {
    slug: string;
    href: string;
    Icon: SvgAsset;
    ariaLabel: string;
}

export const MENU_NAV_LINKS: MenuLink[] = [
    { href: '/', label: 'Home' },
    { href: '/events-hub', label: 'Events Hub' },
    { href: '/about-us', label: 'About us' },
    { href: '/contact', label: 'Contact us' },
];

// Web footer links (the footer is gone on the phone, R33).
export const MENU_LEGAL_LINKS: MenuLink[] = [
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Use' },
];

// Web footer socials without Facebook, whose link is empty (R33).
export const MENU_SOCIAL_LINKS: MenuSocialLink[] = [
    {
        slug: 'instagram',
        href: 'https://www.instagram.com/greyballsite?igsh=MXZpd2FqOXlsOHk1OA==',
        Icon: SocialInstagram,
        ariaLabel: 'Follow us on Instagram',
    },
    {
        slug: 'x',
        href: 'https://x.com/greyballsite',
        Icon: SocialX,
        ariaLabel: 'Follow us on Twitter',
    },
];
