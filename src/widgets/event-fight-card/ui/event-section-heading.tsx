import { View } from 'react-native';

import { Text } from '@/shared/ui/text';
import { Typography } from '@/shared/ui/typography-comp';

type EventSectionHeadingProps = {
    title: string;
    detail?: string;
    note?: string;
};

export function EventSectionHeading({
    title,
    detail,
    note,
}: EventSectionHeadingProps) {
    return (
        <View className="gap-1">
            <View className="flex-row items-baseline justify-between">
                <Typography variant="label-caps" role="heading" aria-level={2}>
                    {title}
                </Typography>
                {detail ? (
                    <Text className="text-caption text-text-muted">
                        {detail}
                    </Text>
                ) : null}
            </View>
            {note ? (
                <Text className="text-caption text-text-muted">{note}</Text>
            ) : null}
        </View>
    );
}
