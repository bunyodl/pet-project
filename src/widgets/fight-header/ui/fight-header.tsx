import { View } from 'react-native';

import { cn } from '@/shared/lib/class-names/cn';
import { Text } from '@/shared/ui/text';

import { HEADER_CORNER } from '../config/fight-header-style';
import type { FightHeaderProps } from '../types/fight-header-props.type';
import { FightCenterPill } from './fight-center-pill';
import { FightHeaderFighterColumn } from './fight-header-fighter-column';
import { FightHeaderToolbar } from './fight-header-toolbar';
import { FightStatusPill } from './fight-status-pill';

export function FightHeader({
    tagLine,
    fighters,
    hasWinner,
    status,
    backLabel,
    onBack,
    onShare,
}: FightHeaderProps) {
    const [left, right] = fighters;

    return (
        <View className={cn('bg-navy gap-4.5 px-4 pt-14 pb-6', HEADER_CORNER)}>
            <FightHeaderToolbar
                backLabel={backLabel}
                onBack={onBack}
                onShare={onShare}
            />
            <Text
                role="heading"
                className="text-micro text-on-dark-muted text-center font-semibold tracking-[0.8px] uppercase"
            >
                {tagLine}
            </Text>
            <View className="flex-row items-center gap-2">
                <FightHeaderFighterColumn fighter={left} />
                <FightCenterPill hasWinner={hasWinner} />
                <FightHeaderFighterColumn fighter={right} />
            </View>
            {status ? <FightStatusPill status={status} /> : null}
        </View>
    );
}
