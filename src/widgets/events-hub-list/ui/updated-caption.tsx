import { Text } from '@/shared/ui/text';

import { formatUpdatedAgo } from '../lib/format-updated-ago';

interface UpdatedCaptionProps {
    updatedAt: number;
    now: number;
}

export function UpdatedCaption({ updatedAt, now }: UpdatedCaptionProps) {
    return (
        <Text className="text-micro text-text-muted pt-4 text-center">
            {formatUpdatedAgo(updatedAt, now)}
        </Text>
    );
}
