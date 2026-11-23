import { hasPlatformWord } from '@/shared/lib/social/get-social-icon';

const ALLOWED_SOCIAL_PLATFORMS = ['facebook', 'instagram', 'youtube'] as const;

const WHOLE_WORD_PLATFORMS = ['twitter', 'x'] as const;

export function isAllowedSocialPlatform(platform: string): boolean {
    const platformLower = platform.toLowerCase();
    return (
        ALLOWED_SOCIAL_PLATFORMS.some(allowed =>
            platformLower.includes(allowed),
        ) || WHOLE_WORD_PLATFORMS.some(word => hasPlatformWord(platform, word))
    );
}
