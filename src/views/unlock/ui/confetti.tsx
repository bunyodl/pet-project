import { useReducedMotion } from 'react-native-reanimated';

import { CONFETTI } from '../config/unlock-motion';
import { ConfettiPiece } from './confetti-piece';

export function Confetti() {
    const reduced = useReducedMotion();

    if (reduced) {
        return null;
    }

    return CONFETTI.map(({ id, ...piece }) => <ConfettiPiece key={id} {...piece} />);
}
