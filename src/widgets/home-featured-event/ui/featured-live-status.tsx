import { View } from 'react-native';

import { Tag } from '@/shared/ui/tag';
import { Text } from '@/shared/ui/text';

type FeaturedLiveStatusProps = {
    detail: string | null;
};

export function FeaturedLiveStatus({ detail }: FeaturedLiveStatusProps) {
    return (
        <View
            role="status"
            className="bg-live/18 border-live/55 flex-row items-center gap-3 rounded-lg border px-4 py-3.5"
        >
            <Tag variant="live" label="LIVE" className="self-center" />
            <View className="flex-1 gap-0.5">
                <Text className="text-body-lg text-on-dark font-bold">
                    Prelims underway
                </Text>
                {detail ? (
                    <Text className="text-caption text-on-dark/80">
                        {detail}
                    </Text>
                ) : null}
            </View>
        </View>
    );
}
