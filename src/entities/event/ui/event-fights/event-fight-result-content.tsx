import { View } from 'react-native';

import type { FightDetailsResponse } from '@/entities/fighter';

import { TitleBeltIcon } from '@/shared/assets/svg/title-belt-icon';
import { cn } from '@/shared/lib/class-names/cn';
import { TypographyH4, TypographySpan } from '@/shared/ui/typography';

import {
    formatFightResult,
    formatFightTitle,
    formatRoundsLabel,
} from '../../lib/format-fight-details';
import type { ResultOutcome } from '../../lib/get-event-fight-outcome';
import { EVENT_RESULT_OUTCOME_COLOR_MAP } from '../../lib/result-outcome-color-map';

interface EventFightResultContentProps {
    fight: FightDetailsResponse;
    resultOutcome: ResultOutcome;
}

/** Centre of the fighters row: `VS` and the result text. */
export function EventFightResultContent({
    fight,
    resultOutcome,
}: EventFightResultContentProps) {
    return (
        <View
            pointerEvents="none"
            className="absolute inset-0 items-center justify-center"
        >
            <View className="items-center gap-1">
                <TypographySpan className="text-center font-bold">
                    VS
                </TypographySpan>
                <EventFightResultContentResult
                    result={formatFightResult(fight)}
                    resultOutcome={resultOutcome}
                />
            </View>
        </View>
    );
}

interface EventFightResultContentTitleProps {
    fight: FightDetailsResponse;
    className?: string;
}

export function EventFightResultContentTitle({
    fight,
    className,
}: EventFightResultContentTitleProps) {
    const belt = fight.isForTitle ? (
        <TitleBeltIcon width={22} height={12} />
    ) : null;

    return (
        <View className={cn('flex-row items-center gap-2', className)}>
            {belt}
            <TypographyH4 className="text-center text-sm">
                {formatFightTitle(fight)}
            </TypographyH4>
            {belt}
        </View>
    );
}

interface EventFightResultContentRoundsProps {
    rounds: string | null;
    className?: string;
}

export function EventFightResultContentRounds({
    rounds,
    className,
}: EventFightResultContentRoundsProps) {
    const label = formatRoundsLabel(rounds);
    if (!label) return null;

    return (
        <TypographySpan
            className={cn('text-sm font-medium opacity-50', className)}
        >
            {label}
        </TypographySpan>
    );
}

interface EventFightResultContentResultProps {
    result: string | null;
    resultOutcome: ResultOutcome;
    className?: string;
}

export function EventFightResultContentResult({
    result,
    resultOutcome,
    className,
}: EventFightResultContentResultProps) {
    if (!result) return null;

    return (
        <TypographySpan
            className={cn(
                'max-w-30 text-center text-[10px] font-bold',
                EVENT_RESULT_OUTCOME_COLOR_MAP[resultOutcome],
                className,
            )}
        >
            {result}
        </TypographySpan>
    );
}
