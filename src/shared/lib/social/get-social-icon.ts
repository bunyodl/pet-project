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
