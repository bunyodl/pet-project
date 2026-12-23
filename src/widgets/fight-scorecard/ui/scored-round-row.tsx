import { type ComponentRef, useRef } from 'react';
import { Pressable, View } from 'react-native';

import type { RoundScore } from '@/features/score-round';

import type { FocusTarget } from '@/shared/ui/overlay-layer';
import { ScoreRow } from '@/shared/ui/score-row';
import { Text } from '@/shared/ui/text';

import { ROUND_MAX } from '../config/scorecard-config';

interface ScoredRoundRowProps {
    round: number;
    score: RoundScore;
    editable: boolean;
    note: string | null;
    onChange: (opener: FocusTarget) => void;
}

export function ScoredRoundRow({ round, score, editable, note, onChange }: ScoredRoundRowProps) {
    const changeRef = useRef<ComponentRef<typeof View>>(null);
    const row = (
        <ScoreRow
            leftScore={score.left}
            rightScore={score.right}
            max={ROUND_MAX}
            label={`Round ${round}`}
        />
    );

    return (
        <View className="gap-1.5">
            {editable ? (
                <Pressable
                    ref={changeRef}
                    role="button"
                    aria-label={`Change Round ${round}, ${score.left} to ${score.right}`}
                    onPress={() => onChange(changeRef)}
                    className="active:opacity-70"
                >
                    {row}
                </Pressable>
            ) : (
                row
            )}
            {note ? <Text className="text-micro text-text-muted px-1">{note}</Text> : null}
        </View>
    );
}
