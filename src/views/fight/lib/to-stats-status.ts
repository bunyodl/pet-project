import type { FightStatsStatus } from '../types/fight-screen-data.type';

interface StatsStatusInput {
    isError: boolean;
    hasData: boolean;
    hasEvent: boolean;
    lookupStatus: FightStatsStatus;
}

export function toStatsStatus({
    isError,
    hasData,
    hasEvent,
    lookupStatus,
}: StatsStatusInput): FightStatsStatus {
    if (isError) {
        return 'error';
    }
    if (hasData) {
        return 'ready';
    }
    if (hasEvent) {
        return 'pending';
    }
    return lookupStatus;
}
