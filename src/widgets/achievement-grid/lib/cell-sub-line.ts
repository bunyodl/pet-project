import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { entryProgress } from '@/shared/api/mock/achievements/entry-progress';
import { formatHolderShare } from '@/shared/api/mock/achievements/holder-share';

export interface CellSubLine {
    text: string;
    accent: boolean;
}

export function cellSubLine(entry: AchievementEntry): CellSubLine {
    if (entry.earnedAt !== null) {
        return { text: formatHolderShare(entry.holderShare), accent: false };
    }
    return { text: entryProgress(entry) ?? 'Locked', accent: true };
}
