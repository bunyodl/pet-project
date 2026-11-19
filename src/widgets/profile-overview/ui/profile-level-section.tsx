import type { PredictionProfile } from '@/entities/prediction';
import { LevelProgress } from '@/entities/user';

interface ProfileLevelSectionProps {
    profile: PredictionProfile;
}

export function ProfileLevelSection({ profile }: ProfileLevelSectionProps) {
    return (
        <LevelProgress
            level={profile.level}
            levelProgress={profile.levelProgress}
            currentXp={profile.totalXp}
            xpForNextLevel={profile.xpForNextLevel}
        />
    );
}
