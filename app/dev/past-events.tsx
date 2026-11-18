import { View } from 'react-native';

import { OrganizationPreviousEventsTable } from '@/widgets/organization-previous-events-table';

import { Text } from '@/shared/ui/text';

// Demo of the past events list on the dev API until the organization screen
// (GM-150) mounts it.
export default function PastEventsDemoScreen() {
    return (
        <View className="bg-background pt-safe flex-1">
            <OrganizationPreviousEventsTable
                organizationSlug="ultimate-fighting-championship-20"
                ListHeaderComponent={
                    <Text className="text-muted-foreground text-sm">
                        Screen content above the list (demo)
                    </Text>
                }
            />
        </View>
    );
}
