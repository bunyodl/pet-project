import type { FighterBorderMode } from '../model/types/prediction-fight-card-data.type';

interface ShouldReduceFighterOpacityParams {
    isDimmed: boolean;
    border: FighterBorderMode;
}

/**
 * Half opacity for a fighter column.
 *
 * Before a result, the fighter the user did not pick is dimmed. After a
 * result, only the fighter who lost stays dimmed so the winner returns to
 * full opacity. Draw and no contest leave both columns full.
 */
export function shouldReduceFighterOpacity({
    isDimmed,
    border,
}: ShouldReduceFighterOpacityParams): boolean {
    if (border.type === 'won') {
        return false;
    }

    if (border.type === 'outcome') {
        if (border.outcome === 'won') {
            return false;
        }

        if (border.outcome === 'lost') {
            return true;
        }

        if (border.outcome === 'draw' || border.outcome === 'no-contest') {
            return false;
        }
    }

    return isDimmed;
}
