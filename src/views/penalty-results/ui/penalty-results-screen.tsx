import { useRouter } from 'expo-router';
import { ScrollView } from 'react-native';

import type { Penalties } from '@/shared/api/mock/penalties/penalties';
import { routes } from '@/shared/config/routes';
import { ScreenHeader } from '@/shared/ui/screen-header';

import { LevelCard } from './level-card';
import { PastPicks } from './past-picks';
import { ResultsStats } from './results-stats';

export function PenaltyResultsScreen({ penalties }: { penalties: Penalties }) {
    const router = useRouter();
    const { standing, night } = penalties;

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="pb-safe-offset-8"
        >
            <ScreenHeader
                backLabel="Profile"
                title="My Predictions"
                className="px-4"
                onBack={() => router.navigate(routes.me)}
            />
            <LevelCard standing={standing} />
            <ResultsStats standing={standing} />
            <PastPicks night={night} tier={standing.tier} />
        </ScrollView>
    );
}
