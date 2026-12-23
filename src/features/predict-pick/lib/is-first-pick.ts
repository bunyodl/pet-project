import type { PredictionProfile } from '@/entities/prediction';

interface IsFirstPickParams {
    profile: PredictionProfile | undefined;
    activeEventsCount: number | undefined;
}

export function isFirstPick({ profile, activeEventsCount }: IsFirstPickParams): boolean {
    if (!profile || activeEventsCount === undefined) {
        return false;
    }

    return profile.wins + profile.losses === 0 && activeEventsCount === 0;
}
