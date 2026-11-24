import { View } from 'react-native';

import { Text } from '@/shared/ui/text';

import type { StartTime } from '../lib/get-start-time';
import { DetailsSection } from './details-section';

export function EventScheduleSection({ start }: { start: StartTime }) {
    return (
        <DetailsSection title="Schedule" className="gap-2">
            <View className="border-divider flex-row justify-between gap-4 border-b py-3">
                <Text className="text-body text-text-muted">Starts</Text>
                <Text className="text-body font-medium">{start.clock}</Text>
            </View>
            {start.zone ? (
                <Text className="text-micro text-text-muted pt-0.5">
                    {`Times in your time zone (${start.zone}).`}
                </Text>
            ) : null}
        </DetailsSection>
    );
}
