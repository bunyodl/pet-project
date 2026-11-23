import { Link } from 'expo-router';
import { ChevronDown } from 'lucide-react-native';
import { type ReactNode, useState } from 'react';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { formatFightTime } from '@/shared/lib/strings/format-fight-time';
import { formatResultLead } from '@/shared/lib/strings/format-result-lead';
import { Collapsible, CollapsibleContent } from '@/shared/ui/collapsible';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import type { FightRowResult } from '../../types/fight-row-result.type';
import type { FightingRecordFightResponse } from '../../types/fighting-record-details-response.type';
import { FighterDetailsMediaLink } from './fighter-details-media-link';
import { FighterDetailsResultBadge } from './fighter-details-result-badge';

interface FighterPreviousFightRowMobileProps {
    fight: FightingRecordFightResponse;
    result: FightRowResult;
    formattedDate: ReactNode;
    firstMediaLink: { linkURI: string } | null;
    isCancelled: boolean;
}

/** A previous fight row; pressing it (not a link) expands the details. */
export function FighterPreviousFightRowMobile({
    fight,
    result,
    formattedDate,
    firstMediaLink,
    isCancelled,
}: FighterPreviousFightRowMobileProps) {
    const [isOpen, setIsOpen] = useState(false);
    const lead = formatResultLead(fight.result, fight.lead);
    const finishTime = formatFightTime(
        fight.finishedAtRound,
        fight.finishedAtTime,
    );

    return (
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
            <Pressable
                role="button"
                aria-expanded={isOpen}
                aria-label={`Fight against ${fight.opponentName}. ${isOpen ? 'Collapse' : 'Expand'} for details.`}
                onPress={() => setIsOpen(previous => !previous)}
                className={cn(
                    'bg-surface-1 relative flex-col gap-2 rounded-l-[13.19px] py-4 pr-4 pl-[40px]',
                    isCancelled && 'opacity-60',
                )}
            >
                <FighterDetailsResultBadge result={result} />

                <View className="flex-row items-center justify-between">
                    <View className="gap-2">
                        <Link href={`/fighters/${fight.opponentSlug}`} asChild>
                            <Pressable role="link">
                                <Text className="text-secondary text-sm leading-none font-bold">
                                    {fight.opponentName}
                                </Text>
                            </Pressable>
                        </Link>
                        {fight.fighterRecordBeforeFight && (
                            <Text className="text-secondary text-xs leading-none font-medium">
                                {fight.fighterRecordBeforeFight}
                            </Text>
                        )}
                    </View>

                    <View className="items-end gap-2">
                        <Link href={`/events/${fight.eventSlug}`} asChild>
                            <Pressable role="link" className="max-w-[140px]">
                                <Text
                                    numberOfLines={1}
                                    className="text-secondary text-right text-sm leading-none font-medium"
                                >
                                    {fight.eventName}
                                </Text>
                            </Pressable>
                        </Link>
                        <Text className="text-tone-7 text-xs leading-none font-medium">
                            {formattedDate}
                        </Text>
                    </View>
                </View>

                <CollapsibleContent>
                    <View className="flex-col gap-1">
                        {fight.weightClass && (
                            <Text className="text-tone-7 text-xs leading-none font-normal">
                                {fight.weightClass} bout
                            </Text>
                        )}

                        <View className="flex-row items-center justify-between">
                            <View className="flex-col gap-1">
                                {lead && (
                                    <Text className="text-secondary text-sm leading-none font-normal">
                                        {lead}
                                    </Text>
                                )}
                                {finishTime && (
                                    <Text className="text-secondary text-sm leading-none font-normal">
                                        {finishTime}
                                    </Text>
                                )}
                            </View>

                            {!isCancelled && (
                                <FighterDetailsMediaLink
                                    mediaLink={firstMediaLink}
                                    ariaLabel={`Watch fight against ${fight.opponentName}`}
                                />
                            )}
                        </View>
                    </View>
                </CollapsibleContent>

                <View
                    aria-hidden
                    className={cn(
                        'border-primary bg-background absolute -bottom-0.5 left-1/2 -ml-2.5 size-5 items-center justify-center rounded-full border-2',
                        isOpen && 'rotate-180',
                    )}
                >
                    <Icon as={ChevronDown} className="text-primary size-3" />
                </View>
            </Pressable>
        </Collapsible>
    );
}
