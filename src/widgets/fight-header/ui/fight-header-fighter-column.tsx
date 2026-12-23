import { Link } from 'expo-router';
import { Pressable, View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';

import { FIGHTER_COLUMN } from '../config/fight-header-style';
import type { FightHeaderFighter } from '../types/fight-header-props.type';
import { FightFighterContent } from './fight-fighter-content';

interface FightHeaderFighterColumnProps {
    fighter: FightHeaderFighter;
}

export function FightHeaderFighterColumn({ fighter }: FightHeaderFighterColumnProps) {
    if (!fighter.href) {
        return (
            <View className={FIGHTER_COLUMN}>
                <FightFighterContent fighter={fighter} />
            </View>
        );
    }

    return (
        <Link href={fighter.href} asChild>
            <Pressable
                role="link"
                aria-label={fighter.isWinner ? `${fighter.name}, winner` : fighter.name}
                className={cn(FIGHTER_COLUMN, 'active:opacity-70')}
            >
                <FightFighterContent fighter={fighter} />
            </Pressable>
        </Link>
    );
}
