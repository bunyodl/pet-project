import { Pressable } from 'react-native';

import { openLink } from '@/shared/lib/open-link';
import { Text } from '@/shared/ui/text';

import type { DetailRow as DetailRowData } from '../lib/get-detail-rows';

export function DetailRow({ row }: { row: DetailRowData }) {
    const { label, value, url } = row;

    return (
        <Pressable
            role={url ? 'link' : undefined}
            aria-label={url ? `${label} ${value}` : undefined}
            disabled={!url}
            onPress={url ? () => void openLink(url) : undefined}
            className="border-divider min-h-11 flex-row justify-between gap-4 border-b py-3.25 active:opacity-70"
        >
            <Text className="text-body text-text-muted">{label}</Text>
            <Text className="text-body text-ink shrink text-right font-medium">
                {value}
            </Text>
        </Pressable>
    );
}
