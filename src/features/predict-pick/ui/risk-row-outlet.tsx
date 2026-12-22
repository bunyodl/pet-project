import { use } from 'react';

import { METHOD_XP, UNDERDOG_XP, WINNER_XP } from '../config/pick-rules';
import { RiskRowContext } from '../model/risk-row-context';

export function RiskRowOutlet({ underdog }: { underdog: boolean }) {
    const slot = use(RiskRowContext);
    const bonus = underdog ? UNDERDOG_XP : 0;

    return slot
        ? slot({
              underdog,
              minXp: WINNER_XP,
              maxXp: WINNER_XP + METHOD_XP + bonus,
          })
        : null;
}
