import { useEffect, useRef } from 'react';

import { announce } from '@/shared/lib/announce';

import { STAGE_ANNOUNCEMENTS } from '../../config/stage-announcements';
import type { CountdownStage } from '../../lib/get-countdown-stage';

export function useStageAnnouncement(stage: CountdownStage, name: string) {
    const previous = useRef(stage);

    useEffect(() => {
        if (previous.current === stage) {
            return;
        }
        previous.current = stage;
        const message = STAGE_ANNOUNCEMENTS[stage];
        if (message) {
            announce(`${name} ${message}`);
        }
    }, [stage, name]);
}
