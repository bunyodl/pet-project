import { View } from 'react-native';

import { StatusTag } from '@/shared/ui/status-tag';

import { scoredWhenLabel } from '../lib/scored-when-label';

type CardTagsProps = {
    scoredLive: boolean;
    fansAgree: number | null;
};

export function CardTags({ scoredLive, fansAgree }: CardTagsProps) {
    return (
        <View className="flex-row flex-wrap justify-center gap-2">
            <StatusTag
                label={scoredWhenLabel(scoredLive)}
                className="bg-surface border-transparent"
            />
            {fansAgree === null ? null : (
                <StatusTag
                    variant="upcoming"
                    label={`Fans agree ${String(fansAgree)}%`}
                />
            )}
        </View>
    );
}
