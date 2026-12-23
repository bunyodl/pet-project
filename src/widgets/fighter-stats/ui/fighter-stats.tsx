import ChartColumn from 'lucide-react-native/icons/chart-column';
import { View } from 'react-native';

import type { FightingRecordDetailsResponse } from '@/shared/types/fight/fighting-record-details-response.type';
import { EmptyState } from '@/shared/ui/empty-state';
import { Text } from '@/shared/ui/text';

import { getBoutCount } from '../lib/get-bout-count';
import { getFightEnds, getStatSections } from '../lib/get-stat-sections';
import { FightEnds } from './fight-ends';
import { StatSection } from './stat-section';

export function FighterStats({ record }: { record: FightingRecordDetailsResponse | undefined }) {
    const sections = record ? getStatSections(record) : [];
    const ends = record ? getFightEnds(record) : [];

    if (!record || (sections.length === 0 && ends.length === 0)) {
        return (
            <EmptyState
                icon={ChartColumn}
                title="No Stats Yet"
                message="Striking, grappling and finish numbers appear here once they are on record."
                className="px-8 pt-14 pb-10"
            />
        );
    }

    const bouts = getBoutCount(record);
    const level = record.isPro ? 'pro' : 'amateur';

    return (
        <View className="gap-6.5 px-4 pt-5 pb-10">
            {sections.map(section => (
                <StatSection key={section.title} section={section} />
            ))}
            {ends.length > 0 ? <FightEnds rows={ends} /> : null}
            {sections.length > 0 && bouts > 0 ? (
                <Text className="text-caption text-text-muted leading-[1.5]">
                    {`Across ${bouts} ${level} bouts with official stats. Per-minute numbers use fight time only.`}
                </Text>
            ) : null}
        </View>
    );
}
