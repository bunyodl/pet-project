import type { ScorecardShareData } from '@/features/share-card';

import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

type ShareFighter = ScorecardShareData['fighters'][number];

export function toShareFighter(fullName: string | null): ShareFighter {
    const name = (fullName ?? 'TBA').trim();
    return {
        name: name.split(/\s+/).pop() ?? name,
        initials: initialsFormatter(name),
    };
}
