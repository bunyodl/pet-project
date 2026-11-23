import type { FighterBorderMode } from '../model/types/prediction-fight-card-data.type';

interface ShouldReduceFighterOpacityParams {
    isDimmed: boolean;
    border: FighterBorderMode;
}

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
