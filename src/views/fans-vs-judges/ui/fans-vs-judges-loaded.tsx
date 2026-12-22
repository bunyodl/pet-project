import { ScrollView } from 'react-native';

import {
    ShareMyCardButton,
    useFansVsJudges,
    useUserFightCard,
} from '@/widgets/fight-fans-vs-judges-card';

import { ScreenEnter } from '@/shared/ui/screen-enter';

import { useBackToFight } from '../model/hooks/use-back-to-fight';
import { useFansVsJudgesView } from '../model/hooks/use-fans-vs-judges-view';
import type { FightSummary } from '../types/fight-summary.type';
import { FansVsJudgesHeader } from './fans-vs-judges-header';
import { LoadErrorBanner } from './load-error-banner';
import { ViewBody } from './view-body';
import { ViewSkeleton } from './view-skeleton';
import { ViewTabs } from './view-tabs';

export function FansVsJudgesLoaded({ summary }: { summary: FightSummary }) {
    const { request, fighterNames } = summary;
    const { view, setView } = useFansVsJudgesView();
    const { data, isError, refetch } = useFansVsJudges(request);
    const userCard = useUserFightCard(request);
    const onBack = useBackToFight(request.fightId);

    return (
        <ScreenEnter>
            <ScrollView
                className="bg-background"
                contentContainerClassName="px-4 pb-10"
            >
                <FansVsJudgesHeader
                    backLabel={`${fighterNames[0]} vs. ${fighterNames[1]}`}
                    controversy={data?.controversy}
                    onBack={onBack}
                />
                <ViewTabs value={view} onChange={setView} />
                {data ? (
                    <ViewBody
                        view={view}
                        data={data}
                        summary={summary}
                        userCard={userCard}
                    />
                ) : isError ? (
                    <LoadErrorBanner
                        offline={false}
                        onRetry={() => void refetch()}
                    />
                ) : (
                    <ViewSkeleton />
                )}
                <ShareMyCardButton
                    fightId={request.fightId}
                    className="mt-4.5"
                />
            </ScrollView>
        </ScreenEnter>
    );
}
