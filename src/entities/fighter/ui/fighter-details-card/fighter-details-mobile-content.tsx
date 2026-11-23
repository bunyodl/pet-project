import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import type { FighterProfileResponse } from '../../types/fighter-profile-response.type';
import { buildFighterDetailRows } from '../build-fighter-detail-rows';

interface FighterDetailsMobileContentProps {
    fighterProfile: FighterProfileResponse;
    organizationName?: string | null;
    organizationSlug?: string | null;
    affiliation?: string | null;
}

/**
 * Label / value rows inside the combined stats card.
 */
export function FighterDetailsMobileContent({
    fighterProfile,
    organizationName,
    organizationSlug,
    affiliation,
}: FighterDetailsMobileContentProps) {
    const visibleRows = buildFighterDetailRows({
        fighterProfile,
        organizationName,
        organizationSlug,
        affiliation,
    });

    return (
        <View className="flex-col">
            {visibleRows.map((row, index) => (
                <View
                    key={row.label}
                    className={cn(
                        'min-h-[34px] w-full flex-row items-center justify-between gap-1 py-2',
                        index !== visibleRows.length - 1 &&
                            'border-border border-b',
                    )}
                >
                    <Text className="text-foreground shrink-0 text-sm font-medium">
                        {row.label}
                    </Text>
                    <Text className="text-foreground min-w-0 shrink text-right text-sm font-semibold">
                        {row.value}
                    </Text>
                </View>
            ))}
        </View>
    );
}
