import { hasPlatformWord } from '@/shared/utils/get-social-icon';

/** Allowed social media platforms for organization page */
const ALLOWED_SOCIAL_PLATFORMS = ['facebook', 'instagram', 'youtube'] as const;

/** Short names that must match as whole words, so "Fox Sports" does not count as "x". */
const WHOLE_WORD_PLATFORMS = ['twitter', 'x'] as const;

/**
 * Checks if a platform is in the allowed list.
 */
export function isAllowedSocialPlatform(platform: string): boolean {
    const platformLower = platform.toLowerCase();
    return (
        ALLOWED_SOCIAL_PLATFORMS.some(allowed =>
            platformLower.includes(allowed),
        ) || WHOLE_WORD_PLATFORMS.some(word => hasPlatformWord(platform, word))
    );
}
