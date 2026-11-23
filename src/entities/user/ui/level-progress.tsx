import { View } from 'react-native';

import { clampLevelProgress } from '@/entities/user/lib/clamp-level-progress';

import { cn } from '@/shared/lib/class-names/cn';
import { Progress } from '@/shared/ui/progress';
import { Text } from '@/shared/ui/text';

const ROW_CLASS = 'flex-row items-center justify-between';
const LABEL_CLASS = 'text-xs font-medium text-muted-foreground';

interface LevelProgressProps {
    level: number;
    levelProgress: number;
    currentXp: number;
    xpForNextLevel: number;
    className?: string;
}

export function LevelProgress({
    level,
    levelProgress,
    currentXp,
    xpForNextLevel,
    className,
}: LevelProgressProps) {
    return (
        <View className={cn('w-full gap-2', className)}>
            <View className={ROW_CLASS}>
                <Text className={LABEL_CLASS}>{`Level ${level}`}</Text>
                <Text className={LABEL_CLASS}>{`Level ${level + 1}`}</Text>
            </View>
            <Progress
                className="h-2.5"
                value={clampLevelProgress(levelProgress)}
            />
            <View className={ROW_CLASS}>
                <Text className={LABEL_CLASS}>{`${currentXp} XP`}</Text>
                <Text className={LABEL_CLASS}>{`${xpForNextLevel} XP`}</Text>
            </View>
        </View>
    );
}
