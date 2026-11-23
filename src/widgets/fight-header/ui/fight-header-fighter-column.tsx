import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

import type { FightHeaderFighter } from '../types/fight-header-props.type';
import { FightFighterContent } from './fight-fighter-content';

type FightHeaderFighterColumnProps = {
    fighter: FightHeaderFighter;
};

const COLUMN = 'min-w-0 flex-1 items-center gap-2';

export function FightHeaderFighterColumn({
    fighter,
}: FightHeaderFighterColumnProps) {
    if (!fighter.href) {
        return (
            <View className={COLUMN}>
                <FightFighterContent fighter={fighter} />
            </View>
        );
    }

    return (
        <Link href={fighter.href} asChild>
            <Pressable
                role="link"
                aria-label={
                    fighter.isWinner ? `${fighter.name}, winner` : fighter.name
                }
                className={cn(COLUMN, 'active:opacity-70')}
            >
                <FightFighterContent fighter={fighter} />
            </Pressable>
        </Link>
    );
}
