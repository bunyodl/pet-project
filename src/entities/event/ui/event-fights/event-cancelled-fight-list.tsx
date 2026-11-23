import { useState } from 'react';
import { View } from 'react-native';

import {
    type FightDetailsResponse,
    getFighterDisplayName,
} from '@/entities/fighter';

import { cn } from '@/shared/lib/class-names/cn';
import { Separator } from '@/shared/ui/separator';
import { ShowMoreLessButton } from '@/shared/ui/show-more-less-button';

import { EventCancelledFightCard } from './event-cancelled-fight-card';

interface EventCancelledFightListProps {
    cancelledFights: FightDetailsResponse[];
}

const INITIAL_VISIBLE_COUNT = 3;

export function EventCancelledFightList({
    cancelledFights,
}: EventCancelledFightListProps) {
    const [showAll, setShowAll] = useState(false);

    if (!cancelledFights.length) return null;

    const hasMore = cancelledFights.length > INITIAL_VISIBLE_COUNT;
    const visibleFights =
        showAll || !hasMore
            ? cancelledFights
            : cancelledFights.slice(0, INITIAL_VISIBLE_COUNT);

    return (
        <View className="w-full flex-col">
            <Separator className="bg-cancelled-border mb-8" />
            <View className="relative">
                <View className="flex-col gap-2">
                    {visibleFights.map((fight, index) => (
                        <View
                            key={fight.id}
                            className={cn(
                                !showAll &&
                                    hasMore &&
                                    index === INITIAL_VISIBLE_COUNT - 1 &&
                                    'opacity-40',
                            )}
                        >
                            <EventCancelledFightCard
                                fighter1Name={getFighterDisplayName(
                                    fight.fighter1Card.fullName,
                                )}
                                fighter2Name={getFighterDisplayName(
                                    fight.fighter2Card.fullName,
                                )}
                                resultLabel={fight.result}
                                reason={fight.lead}
                            />
                        </View>
                    ))}
                </View>
                {hasMore && (
                    <ShowMoreLessButton
                        isExpanded={showAll}
                        onToggle={() => setShowAll(prev => !prev)}
                        className="-mt-4"
                    />
                )}
            </View>
        </View>
    );
}
