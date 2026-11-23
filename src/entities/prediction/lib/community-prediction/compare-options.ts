import type {
    CommunityPredictionOutcomeOption,
    CommunityPredictionTag,
} from '../../model/community-prediction-view';

const TAG_ORDER: readonly CommunityPredictionTag[] = [
    'result',
    'your-pick',
    'community',
];

// Tagged first, then highlighted, then by votes; ties keep template order.
export function compareOptions(
    a: CommunityPredictionOutcomeOption,
    b: CommunityPredictionOutcomeOption,
) {
    const tagRank = (option: CommunityPredictionOutcomeOption) => {
        const ranks = option.tags.map(tag => TAG_ORDER.indexOf(tag));
        return ranks.length > 0 ? Math.min(...ranks) : TAG_ORDER.length;
    };

    return (
        tagRank(a) - tagRank(b) ||
        Number(b.isHighlighted) - Number(a.isHighlighted) ||
        b.count - a.count
    );
}
