import { RARITY_CLASSES } from '@/shared/ui/achievement-badge-palette';

import type { PillTone } from '../types/unlock-content.type';

export const PILL_TONES: Record<PillTone, { box: string; text: string }> = {
    epic: { box: RARITY_CLASSES.epic.box, text: RARITY_CLASSES.epic.icon },
    plain: { box: 'bg-on-dark/14', text: 'text-on-dark' },
};
