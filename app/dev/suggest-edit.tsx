import { ScrollView, View } from 'react-native';

import { SuggestEditDialog } from '@/shared/ui/suggest-edit-dialog';
import { Text } from '@/shared/ui/text';

function Card({
    label,
    children,
}: {
    label: string;
    children: React.ReactNode;
}) {
    return (
        <View className="bg-surface-2 relative w-full px-3 py-6">
            <View className="absolute -top-3 right-4">{children}</View>
            <Text>{label}</Text>
        </View>
    );
}

export default function SuggestEditDemo() {
    return (
        <ScrollView contentContainerClassName="gap-10 px-6 py-16">
            <Card label="Event card">
                <SuggestEditDialog
                    entityType="events"
                    entityId={59927}
                    entityName="UFC 330: Test & Name"
                    triggerAriaLabel="Suggest an edit for this event"
                />
            </Card>
            <Card label="Organization card">
                <SuggestEditDialog
                    entityType="organizations"
                    entityId={12}
                    entityName="Test Organization"
                    triggerAriaLabel="Suggest an edit for this organization"
                />
            </Card>
            <Card label="Athlete card">
                <SuggestEditDialog
                    entityType="athletes"
                    entityId={345}
                    entityName="Test Fighter"
                    triggerAriaLabel="Suggest an edit for this athlete"
                />
            </Card>
        </ScrollView>
    );
}
