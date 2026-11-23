import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { RESULT_CONFIG } from '../../config/fighter-details-result-badge-config';
import type { FightRowResult } from '../../types/fight-row-result.type';

interface FighterDetailsResultBadgeProps {
    result: FightRowResult;
}

export function FighterDetailsResultBadge({
    result,
}: FighterDetailsResultBadgeProps) {
    const config = RESULT_CONFIG[result ?? 'null'];

    return (
        <View
            aria-label={config.fullLabel}
            className={cn(
                'absolute top-0 bottom-0 left-0 w-[25px] items-center justify-center rounded-l-[17px]',
                config.bgColor,
            )}
        >
            <Text className="text-background text-sm font-bold">
                {config.label}
            </Text>
        </View>
    );
}
