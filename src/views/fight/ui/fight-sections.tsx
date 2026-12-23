import type { FightScreenData } from '../types/fight-screen-data.type';
import { FIGHT_SECTIONS } from './sections/fight-section-list';

export function FightSections({ data }: { data: FightScreenData }) {
    return FIGHT_SECTIONS.filter(({ phases }) => phases.includes(data.phase)).map(
        ({ id, Component }) => <Component key={id} data={data} />,
    );
}
