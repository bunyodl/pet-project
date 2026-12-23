import { ScrollView } from 'react-native';

import type { ExploreMonth } from '../types/explore-events.type';
import { MonthCard } from './month-card';

interface MonthStripProps {
    months: ExploreMonth[];
    selectedKey: string | undefined;
    onSelect: (month: ExploreMonth) => void;
}

export function MonthStrip({ months, selectedKey, onSelect }: MonthStripProps) {
    if (months.length === 0) {
        return null;
    }

    return (
        <ScrollView
            role="tablist"
            aria-label="Month"
            horizontal
            showsHorizontalScrollIndicator={false}
            style={{ flexGrow: 0 }}
            contentContainerClassName="gap-2 px-4 pt-3.5"
        >
            {months.map(month => (
                <MonthCard
                    key={month.key}
                    month={month}
                    selected={month.key === selectedKey}
                    onPress={() => onSelect(month)}
                />
            ))}
        </ScrollView>
    );
}
