import { View } from 'react-native';

import { ExpandableList } from '@/shared/ui/expandable-list';
import { TypographyH3 } from '@/shared/ui/typography';

import { getFightRowResult } from '../../lib/get-fight-result';
import { sortFightsByDateDesc } from '../../lib/sort-fights-by-date-desc';
import type { FightingRecordFightResponse } from '../../types/fighting-record-details-response.type';
import { FighterFightDate } from './fighter-fight-date';
import { FighterPreviousFightRowMobile } from './fighter-previous-fight-row-mobile';

interface FighterDetailsPreviousFightsProps {
    title: string;
    fights: FightingRecordFightResponse[];
    currentFighterId: number;
}

const INITIAL_VISIBLE_FIGHTS = 12;

/** A record's previous fights, newest first, 12 shown until "Show more". */
export function FighterDetailsPreviousFights({
    title,
    fights,
    currentFighterId,
}: FighterDetailsPreviousFightsProps) {
    if (!fights.length) return null;

    return (
        <View className="flex-col gap-4">
            <TypographyH3 className="text-secondary text-2xl font-bold">
                {title}
            </TypographyH3>

            <ExpandableList initialVisibleCount={INITIAL_VISIBLE_FIGHTS}>
                {sortFightsByDateDesc(fights).map(fight => {
                    const result = getFightRowResult(fight, currentFighterId);

                    return (
                        <FighterPreviousFightRowMobile
                            key={fight.id}
                            fight={fight}
                            result={result}
                            formattedDate={
                                <FighterFightDate
                                    date={fight.date}
                                    time={fight.time}
                                    startsAt={fight.startsAt}
                                />
                            }
                            firstMediaLink={fight.mediaLinks[0] ?? null}
                            isCancelled={result === 'C'}
                        />
                    );
                })}
            </ExpandableList>
        </View>
    );
}
