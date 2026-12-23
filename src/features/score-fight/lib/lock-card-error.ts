import { CARD_LOCKED_MESSAGE } from '../config/score-fight';

export function lockCardError(error: Error): string {
    return error.message === CARD_LOCKED_MESSAGE
        ? CARD_LOCKED_MESSAGE
        : "We couldn't lock your card. Try again.";
}
