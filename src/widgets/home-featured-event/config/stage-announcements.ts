import type { CountdownStage } from '../lib/get-countdown-stage';

export const STAGE_ANNOUNCEMENTS: Partial<Record<CountdownStage, string>> = {
    day: 'starts in less than a day',
    soon: 'starts in less than an hour',
    live: 'is live now',
};
