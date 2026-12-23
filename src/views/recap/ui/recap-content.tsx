import { ScrollView } from 'react-native';

import { RecapBouts } from '@/widgets/recap-bouts';
import { RecapEarned } from '@/widgets/recap-earned';
import { RecapHeader } from '@/widgets/recap-header';
import { RecapLevel } from '@/widgets/recap-level';

import type { RecapTotals } from '@/features/prediction-recap';

import type { PredictionProfile, UserPicksFight } from '@/entities/prediction';

import { SECTION_DELAYS_MS } from '../config/recap-motion';
import { RecapFooter } from './recap-footer';
import { RiseIn } from './rise-in';

interface RecapContentProps {
    eventSlug: string;
    eventName: string;
    fights: UserPicksFight[];
    totals: RecapTotals;
    profile: PredictionProfile | undefined;
    onClose: () => void;
}

export function RecapContent({
    eventSlug,
    eventName,
    fights,
    totals,
    profile,
    onClose,
}: RecapContentProps) {
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="grow pb-safe-offset-10"
        >
            <RecapHeader
                eventName={eventName}
                totals={totals}
                fights={fights}
                profile={profile}
                onClose={onClose}
            />
            <RiseIn delayMs={SECTION_DELAYS_MS.earned} className="px-4 pt-5.5">
                <RecapEarned eventSlug={eventSlug} />
            </RiseIn>
            {profile ? (
                <RiseIn delayMs={SECTION_DELAYS_MS.level} className="px-4 pt-4">
                    <RecapLevel profile={profile} />
                </RiseIn>
            ) : null}
            <RiseIn delayMs={SECTION_DELAYS_MS.bouts} className="px-4 pt-5">
                <RecapBouts fights={fights} />
            </RiseIn>
            <RecapFooter
                card={{
                    eventName,
                    ...totals,
                    dots: fights.map(fight => ({
                        id: fight.id,
                        hit: fight.prediction.isWinnerCorrect === true,
                    })),
                }}
            />
        </ScrollView>
    );
}
