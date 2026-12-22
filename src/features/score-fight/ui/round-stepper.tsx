import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { View } from 'react-native';

import { IconButton } from '@/shared/ui/icon-button';
import { Text } from '@/shared/ui/text';

type RoundStepperProps = {
    round: number;
    roundCount: number;
    scoredRounds: number;
    totalLabel: string;
    onGoTo: (round: number) => void;
};

function runningTotal(scoredRounds: number, totalLabel: string): string {
    if (scoredRounds === 0) return 'No rounds scored yet';
    const rounds = scoredRounds === 1 ? 'round' : 'rounds';
    return `Your card ${totalLabel} · after ${scoredRounds} ${rounds}`;
}

export function RoundStepper({
    round,
    roundCount,
    scoredRounds,
    totalLabel,
    onGoTo,
}: RoundStepperProps) {
    return (
        <View className="gap-1">
            <View className="flex-row items-center justify-between gap-3">
                <IconButton
                    icon={ChevronLeft}
                    label="Previous round"
                    disabled={round === 1}
                    className={round === 1 ? 'opacity-40' : undefined}
                    onPress={() => onGoTo(round - 1)}
                />
                <Text
                    role="heading"
                    className="text-body-lg text-ink font-semibold"
                >
                    {`Round ${round} of ${roundCount}`}
                </Text>
                <IconButton
                    icon={ChevronRight}
                    label="Next round"
                    disabled={round === roundCount}
                    className={round === roundCount ? 'opacity-40' : undefined}
                    onPress={() => onGoTo(round + 1)}
                />
            </View>
            <Text className="text-caption text-text-muted text-center">
                {runningTotal(scoredRounds, totalLabel)}
            </Text>
        </View>
    );
}
