import { useRouter } from 'expo-router';

import type { Scorecard } from '@/features/score-fight';

import { routes } from '@/shared/config/routes';

import { useScorecardRow } from '../model/hooks/use-scorecard-row';
import { PickRow } from './pick-row';
import { RowSkeleton } from './row-skeleton';

type ScorecardRowProps = {
    card: Scorecard;
    eventName: string | null;
};

export function ScorecardRow({ card, eventName }: ScorecardRowProps) {
    const router = useRouter();
    const row = useScorecardRow(card, eventName);

    if (!row) return <RowSkeleton />;

    return (
        <PickRow
            row={row}
            onPress={() => router.push(routes.fight(String(row.fightId)))}
        />
    );
}
