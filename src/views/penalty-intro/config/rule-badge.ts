import type { IntroRule } from '../lib/build-intro-rules';

export const RULE_BADGE: Record<IntroRule['tone'], string> = {
    loss: 'bg-loss-bg',
    win: 'bg-win-bg',
    shield: 'bg-primary-tint',
};

export const RULE_BADGE_TEXT: Record<IntroRule['tone'], string> = {
    loss: 'text-loss',
    win: 'text-win',
    shield: 'text-primary-text',
};
