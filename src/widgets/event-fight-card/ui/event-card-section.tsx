import { useState } from 'react';
import { View } from 'react-native';

import type { FightDetailsResponse } from '@/shared/types/fight/fight-details-response.type';
import { Button } from '@/shared/ui/button';
import type { FocusTarget } from '@/shared/ui/overlay-layer';

import {
    PRELIM_VISIBLE_COUNT,
    PRELIMINARY_CARD,
    SECTION_NOTES,
    SECTION_TITLES,
} from '../config/card-sections';
import { getBoutVariant } from '../lib/get-bout-variant';
import { EventBout } from './event-bout';
import { EventSectionHeading } from './event-section-heading';

interface EventCardSectionProps {
    cardType: string;
    fights: FightDetailsResponse[];
    canPredictFight: (fight: FightDetailsResponse) => boolean;
    onPredict: (fightId: number, opener: FocusTarget) => void;
    leaderOf: (fight: FightDetailsResponse) => string | null;
    faded: boolean;
}

export function EventCardSection({
    cardType,
    fights,
    canPredictFight,
    onPredict,
    leaderOf,
    faded,
}: EventCardSectionProps) {
    const [expanded, setExpanded] = useState(false);
    const collapsible = cardType === PRELIMINARY_CARD && fights.length > PRELIM_VISIBLE_COUNT;
    const shown = collapsible && !expanded ? fights.slice(0, PRELIM_VISIBLE_COUNT) : fights;
    const hidden = fights.length - PRELIM_VISIBLE_COUNT;

    return (
        <View className="gap-2.5 pt-5.5">
            <EventSectionHeading
                title={SECTION_TITLES[cardType] ?? cardType}
                note={SECTION_NOTES[cardType]}
            />
            {shown.map((fight, index) => (
                <EventBout
                    key={fight.id}
                    fight={fight}
                    variant={getBoutVariant(cardType, index)}
                    canPredict={canPredictFight(fight)}
                    onPredict={onPredict}
                    leader={leaderOf(fight)}
                    faded={faded}
                />
            ))}
            {collapsible ? (
                <Button
                    variant="ghost"
                    shape="pill"
                    className="h-11"
                    aria-expanded={expanded}
                    onPress={() => setExpanded(!expanded)}
                >
                    {expanded
                        ? 'Show Fewer'
                        : `Show ${hidden} More Prelim ${hidden === 1 ? 'Bout' : 'Bouts'}`}
                </Button>
            ) : null}
        </View>
    );
}
