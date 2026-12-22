import type {
    CardScore,
    FanShare,
    FansVsJudges,
} from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';

function mirrorShare(value: FanShare): FanShare {
    return {
        leftPercent: value.rightPercent,
        drawPercent: value.drawPercent,
        rightPercent: value.leftPercent,
    };
}

function mirrorScore(value: CardScore): CardScore {
    return { left: value.right, right: value.left };
}

export function mirrorFansVsJudges(data: FansVsJudges): FansVsJudges {
    return {
        ...data,
        total: mirrorShare(data.total),
        liveTotal: mirrorShare(data.liveTotal),
        afterTotal: mirrorShare(data.afterTotal),
        rounds: data.rounds.map(round => ({
            ...round,
            fans: mirrorShare(round.fans),
            live: mirrorShare(round.live),
            after: mirrorShare(round.after),
            judges: round.judges.map(mirrorScore),
        })),
        cards: data.cards
            .map(({ card, percent }) => ({ card: mirrorScore(card), percent }))
            .reverse(),
        judges: data.judges.map(mirrorScore),
    };
}
