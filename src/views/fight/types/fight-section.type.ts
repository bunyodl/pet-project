import type { ComponentType } from 'react';

import type { FightPhase } from './fight-phase.type';
import type { FightScreenData } from './fight-screen-data.type';

export interface FightSection {
    id: string;
    phases: readonly FightPhase[];
    Component: ComponentType<{ data: FightScreenData }>;
}
