import type { ShareCardSpec } from '../types/share-card.type';
import { AchievementCard } from './achievement-card';
import { RecapCard } from './recap-card';
import { ScorecardPost } from './scorecard-post';
import { ScorecardStory } from './scorecard-story';

export function ShareCard({ card }: { card: ShareCardSpec }) {
    switch (card.kind) {
        case 'scorecard-story':
            return <ScorecardStory data={card.data} />;
        case 'scorecard-post':
            return <ScorecardPost data={card.data} />;
        case 'recap':
            return <RecapCard data={card.data} />;
        case 'achievement':
            return <AchievementCard data={card.data} />;
    }
}
