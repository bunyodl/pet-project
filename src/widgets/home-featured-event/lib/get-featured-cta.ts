import type { CountdownStage } from './get-countdown-stage';

export function getFeaturedCta(stage: CountdownStage, canPick: boolean) {
    if (stage === 'live') {
        return { label: 'Follow It Live', variant: 'white' } as const;
    }
    if (stage === 'soon' && canPick) {
        return { label: 'Make Your Picks', variant: 'white' } as const;
    }
    return { label: 'View Event', variant: 'white' } as const;
}
