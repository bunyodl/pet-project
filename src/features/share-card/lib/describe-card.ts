import type { ShareCardSpec } from '../types/share-card.type';

export function describeCard(card: ShareCardSpec): string {
    switch (card.kind) {
        case 'scorecard-story':
        case 'scorecard-post': {
            const { fighters, total } = card.data;
            const format = card.kind === 'scorecard-story' ? 'Story' : 'Post';
            return `${format} image of my scorecard: ${fighters[0].name} ${String(total.left)}, ${fighters[1].name} ${String(total.right)}`;
        }
        case 'recap': {
            const { eventName, right, total, xp } = card.data;
            return `Recap image: ${eventName}, ${String(right)} of ${String(total)} picks right, ${String(xp)} XP`;
        }
        case 'achievement':
            return `Achievement image: ${card.data.name}, ${card.data.rarityLine}`;
    }
}
