import type { CommunityAccuracy } from '../types/community-accuracy.type';

export function getPredictionAccuracyEmoji(
    accuracy: CommunityAccuracy,
): string {
    switch (accuracy) {
        case 'correct':
            return '🥰';
        case 'winner-correct-method-wrong':
            return '🤔';
        case 'split':
            return '🤷';
        case 'incorrect':
            return '☹️';
    }
}
