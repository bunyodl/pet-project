import { MapPin } from 'lucide-react-native';
import { View } from 'react-native';

import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { DetailsSection } from './details-section';

type EventVenueSectionProps = {
    venue: string | null;
    location: string | null;
};

export function EventVenueSection({ venue, location }: EventVenueSectionProps) {
    return (
        <DetailsSection title="Venue">
            <View className="bg-surface greyball-border flex-row items-center gap-3 p-4">
                <Icon as={MapPin} className="text-text-muted size-5" />
                <View className="flex-1">
                    {venue ? (
                        <Text className="text-body text-ink font-semibold">
                            {venue}
                        </Text>
                    ) : null}
                    {location ? (
                        <Text className="text-body text-text-secondary">
                            {location}
                        </Text>
                    ) : null}
                </View>
            </View>
        </DetailsSection>
    );
}
