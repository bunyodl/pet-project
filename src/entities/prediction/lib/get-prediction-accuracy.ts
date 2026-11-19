import type { CommunityAccuracy } from '../types/community-accuracy.type';

/** Copy for the community accuracy verdict, which the API computes. */
export function getPredictionAccuracyMessage(
    status: CommunityAccuracy,
): string {
    switch (status) {
        case 'correct':
            return 'Majority of the community got it right';
        case 'winner-correct-method-wrong':
            return 'Majority community predicted the winner, but the method was different';
        case 'incorrect':
            return 'Oops! Majority of the community got it wrong';
        case 'split':
            return 'The community was split on this one';
    }
}
