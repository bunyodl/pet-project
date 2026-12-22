import { FIGHTER_TABS, type FighterTabValue } from '../config/fighter-tabs';

export function isFighterTab(value: unknown): value is FighterTabValue {
    return FIGHTER_TABS.some(tab => tab.value === value);
}
