import type { RankMovement } from '@/shared/api/mock/rankings/rankings';

export function formatMovement(movement: RankMovement): {
    label: string;
    spoken: string;
} {
    switch (movement.kind) {
        case 'up':
            return {
                label: `↑ ${movement.places}`,
                spoken: `up ${movement.places}`,
            };
        case 'down':
            return {
                label: `↓ ${movement.places}`,
                spoken: `down ${movement.places}`,
            };
        case 'new':
            return { label: 'New', spoken: 'new in the rankings' };
        case 'same':
            return { label: '—', spoken: 'no change' };
    }
}
