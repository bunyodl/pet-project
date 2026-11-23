import type { GetEventFightResponse } from '@/entities/event';

export type FightRecord = GetEventFightResponse['fight'];
export type FightRecordFighter = FightRecord['fighter1'];
