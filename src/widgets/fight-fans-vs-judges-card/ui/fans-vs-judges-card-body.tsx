import { View } from 'react-native';

import type { FansVsJudgesRequest } from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import { routes } from '@/shared/config/routes';
import { Banner } from '@/shared/ui/banner';
import { Button } from '@/shared/ui/button';
import { Skeleton } from '@/shared/ui/skeleton';

import { buildComparisonBoxes } from '../lib/build-comparison-boxes';
import { useFansVsJudges } from '../model/hooks/use-fans-vs-judges';
import { useUserFightCard } from '../model/hooks/use-user-fight-card';
import { BreakdownLink } from './breakdown-link';
import { ComparisonBoxTile } from './comparison-box-tile';
import { ShareMyCardButton } from './share-my-card-button';

type FansVsJudgesCardBodyProps = {
    request: FansVsJudgesRequest;
    fighterNames: readonly [string, string];
};

export function FansVsJudgesCardBody({
    request,
    fighterNames,
}: FansVsJudgesCardBodyProps) {
    const { data, isError, refetch } = useFansVsJudges(request);
    const userCard = useUserFightCard(request);

    if (isError) {
        return (
            <Banner
                variant="error"
                message="Fan and judge cards could not be loaded."
                action={
                    <Button
                        variant="outline"
                        size="sm"
                        shape="pill"
                        onPress={() => void refetch()}
                    >
                        Retry
                    </Button>
                }
            />
        );
    }

    if (!data) return <Skeleton aria-busy className="h-28 w-full rounded-lg" />;

    return (
        <>
            <View className="flex-row gap-2">
                {buildComparisonBoxes({ data, userCard, fighterNames }).map(
                    box => (
                        <ComparisonBoxTile key={box.id} {...box} />
                    ),
                )}
            </View>
            <BreakdownLink
                href={routes.fansVsJudges(String(request.fightId))}
            />
            <ShareMyCardButton fightId={request.fightId} />
        </>
    );
}
