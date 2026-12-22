import { useRouter } from 'expo-router';
import { ScrollView } from 'react-native';

import { NightBreakdown } from '@/features/xp-penalties';

import type { Penalties } from '@/shared/api/mock/penalties/penalties';
import { routes } from '@/shared/config/routes';

import { RISE } from '../config/recap-motion';
import { buildRecap } from '../lib/build-recap';
import { MotionIn } from './motion-in';
import { RecapActions } from './recap-actions';
import { RecapHero } from './recap-hero';
import { RecapLevelSection } from './recap-level-section';

export function PenaltyRecapScreen({ penalties }: { penalties: Penalties }) {
    const router = useRouter();
    const recap = buildRecap(penalties);

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="grow pb-safe-offset-10"
        >
            <RecapHero
                recap={recap}
                onClose={() => router.navigate(routes.penalty.results)}
            />
            <MotionIn
                keyframes={RISE.keyframes}
                durationMs={RISE.durationMs}
                delayMs={RISE.delaysMs.breakdown}
                className="px-4 pt-6"
            >
                <NightBreakdown breakdown={recap.breakdown} />
            </MotionIn>
            <MotionIn
                keyframes={RISE.keyframes}
                durationMs={RISE.durationMs}
                delayMs={RISE.delaysMs.level}
                className="px-4 pt-2"
            >
                <RecapLevelSection level={recap.level} />
            </MotionIn>
            <RecapActions />
        </ScrollView>
    );
}
