import type { PredictionProfile } from '@/entities/prediction';

import { detectLevelUp } from '../lib/detect-level-up';
import type { LevelMoment, LevelSnapshot } from '../types/level-snapshot.type';
import {
    readLastSeenLevel,
    writeLastSeenLevel,
} from './last-seen-level-storage';
import { type OpenUnlockOptions, openUnlock } from './open-unlock';
import { setUnlockMoment } from './unlock-moment-store';

export interface LevelCheckContext extends OpenUnlockOptions {
    tonightXp: number | null;
}

export async function runLevelCheck(
    scope: string,
    profile: PredictionProfile,
    context: LevelCheckContext,
): Promise<LevelMoment> {
    const before = await readLastSeenLevel(scope);
    const after: LevelSnapshot = { level: profile.level, tier: profile.tier };
    const moment = detectLevelUp(before, after);

    if (moment !== 'none') {
        setUnlockMoment({
            kind: moment,
            level: profile.level,
            tier: profile.tier,
            previousTier: before?.tier ?? profile.tier,
            xpToNextLevel: Math.max(
                0,
                profile.xpForNextLevel - profile.totalXp,
            ),
            tonightXp: context.tonightXp,
            eventSlug: context.eventSlug,
        });
        openUnlock(moment, context);
    }
    await writeLastSeenLevel(scope, after);

    return moment;
}
