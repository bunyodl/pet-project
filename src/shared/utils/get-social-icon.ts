/**
 * Maps social media / link platform names to their icon names.
 * Uses fuzzy matching (includes) so API values like "UFC Fight Pass" match.
 * Entries flagged wholeWord match only complete words, so the short keyword
 * "x" does not match names like "Fox Sports" or "HBO Max".
 * Used for event media links, organization links, etc.
 */

export type SocialIconName =
    | 'facebook'
    | 'instagram'
    | 'x'
    | 'youtube'
    | 'tiktok'
    | 'tickets'
    | 'website'
    | 'placeholder';

const PLATFORM_ICONS: {
    keywords: string[];
    icon: SocialIconName;
    wholeWord?: boolean;
}[] = [
    { keywords: ['facebook'], icon: 'facebook' },
    { keywords: ['instagram'], icon: 'instagram' },
    { keywords: ['twitter', 'x'], icon: 'x', wholeWord: true },
    { keywords: ['youtube'], icon: 'youtube' },
    { keywords: ['tiktok'], icon: 'tiktok' },
    {
        keywords: ['tickets', 'ticket', 'ufc fight pass', 'fight pass'],
        icon: 'tickets',
    },
    { keywords: ['website', 'web'], icon: 'website' },
];

const DEFAULT_ICON: SocialIconName = 'placeholder';

/**
 * True when `word` appears in the platform name as a complete word
 * (so "x" matches "Twitter / X" but not "Fox Sports").
 */
export function hasPlatformWord(platform: string, word: string): boolean {
    return platform
        .toLowerCase()
        .split(/[^a-z0-9]+/)
        .includes(word);
}

export function getSocialIcon(platform: string): SocialIconName {
    const lower = platform.toLowerCase().trim();
    const words = lower.split(/[^a-z0-9]+/);
    const entry = PLATFORM_ICONS.find(({ keywords, wholeWord }) =>
        keywords.some(kw =>
            wholeWord ? words.includes(kw) : lower.includes(kw),
        ),
    );
    return entry?.icon ?? DEFAULT_ICON;
}
