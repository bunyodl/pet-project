import { View } from 'react-native';

import { FightTaleOfTheTape } from '@/widgets/fight-tale-of-the-tape';

import { toTapeFighter } from '../../lib/to-tape-fighter';
import type { FightScreenData } from '../../types/fight-screen-data.type';

export function TaleSection({ data }: { data: FightScreenData }) {
    return (
        <View className="mx-4 mt-6">
            <FightTaleOfTheTape
                fighters={[
                    toTapeFighter(data.fight.fighter1, data.ages[0]),
                    toTapeFighter(data.fight.fighter2, data.ages[1]),
                ]}
            />
        </View>
    );
}
