import { View } from 'react-native';

import { SWEEP_BEAMS } from '@/views/onboarding/config/welcome/welcome-scene';
import { SweepBeams } from '@/views/onboarding/ui/shared/sweep-beams';
import { Fighter } from '@/views/onboarding/ui/welcome/fighter';
import { FloorGlow } from '@/views/onboarding/ui/welcome/floor-glow';
import { FloorOctagon } from '@/views/onboarding/ui/welcome/floor-octagon';
import { WhoPill } from '@/views/onboarding/ui/welcome/who-pill';

export function WelcomeScene() {
    return (
        <View
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-[-100px] h-[470px] overflow-hidden"
        >
            <SweepBeams config={SWEEP_BEAMS} />
            <FloorOctagon />
            <FloorGlow />
            <Fighter side="left" />
            <Fighter side="right" />
            <WhoPill />
        </View>
    );
}
