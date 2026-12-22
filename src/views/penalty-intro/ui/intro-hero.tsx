import { View } from 'react-native';
import Animated, { useReducedMotion } from 'react-native-reanimated';

import { TIER_FIRST_LEVEL } from '@/features/xp-penalties';

import { PREDICTION_TIER_CONFIG } from '@/entities/prediction';

import { Text } from '@/shared/ui/text';

import {
    HALO_PULSE,
    HALO_SIZE,
    HERO,
    MEDAL_IN,
    MEDAL_SIZE,
} from '../config/intro-motion';

const TIER = 'Contender';

export function IntroHero() {
    const reduced = useReducedMotion();
    const Medal = PREDICTION_TIER_CONFIG[TIER].Icon;

    return (
        <View
            className="bg-navy items-center justify-center gap-3.5 rounded-br-[40px]"
            style={{ height: HERO.height }}
        >
            <Animated.View
                aria-hidden
                className="border-primary/50 absolute rounded-full border"
                style={[
                    { top: HERO.haloTop, width: HALO_SIZE, height: HALO_SIZE },
                    reduced ? undefined : HALO_PULSE,
                ]}
            />
            <Animated.View
                style={[
                    { marginTop: HERO.medalTop },
                    reduced ? undefined : MEDAL_IN,
                ]}
            >
                <Medal {...MEDAL_SIZE} aria-label={`${TIER} tier medal`} />
            </Animated.View>
            <Text className="text-label-caps text-on-dark-muted font-semibold tracking-[1px] uppercase">
                {`Promoted to ${TIER} · Lv ${String(TIER_FIRST_LEVEL[TIER])}`}
            </Text>
        </View>
    );
}
