import { View } from 'react-native';

import type { AchievementEntry } from '@/shared/api/mock/achievements/achievements';
import { Text } from '@/shared/ui/text';

import { COLUMNS, SPACER_KEYS } from '../config/grid-config';
import { AchievementCell } from './achievement-cell';

type AchievementGroupProps = {
    title: string;
    rows: AchievementEntry[][];
    onSelect: (id: string) => void;
};

export function AchievementGroup({
    title,
    rows,
    onSelect,
}: AchievementGroupProps) {
    return (
        <View className="gap-3 px-4 pt-6">
            <Text
                role="heading"
                aria-level={2}
                className="text-label-caps text-text-muted font-semibold uppercase"
            >
                {title}
            </Text>
            <View className="gap-3.5">
                {rows.map(row => (
                    <View
                        key={row.map(entry => entry.id).join()}
                        className="flex-row gap-2.5"
                    >
                        {row.map(entry => (
                            <AchievementCell
                                key={entry.id}
                                entry={entry}
                                onPress={onSelect}
                            />
                        ))}
                        {SPACER_KEYS.slice(0, COLUMNS - row.length).map(key => (
                            <View key={key} className="flex-1" />
                        ))}
                    </View>
                ))}
            </View>
        </View>
    );
}
