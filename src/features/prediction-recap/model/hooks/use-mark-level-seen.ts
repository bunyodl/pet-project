import { useQueryClient } from '@tanstack/react-query';

import type { LevelSnapshot } from '../../types/level-snapshot.type';
import { writeLastSeenLevel } from '../last-seen-level-storage';
import { predictionRecapKeys } from '../query-keys';

export function useMarkLevelSeen() {
    const queryClient = useQueryClient();

    return (scope: string, snapshot: LevelSnapshot): Promise<void> => {
        queryClient.setQueryData(
            predictionRecapKeys.lastSeenLevel(scope),
            snapshot,
        );
        return writeLastSeenLevel(scope, snapshot);
    };
}
