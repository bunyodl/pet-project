import type {
    CardScore,
    Controversy,
    FanCardShare,
    FanShare,
    FansVsJudges,
    FansVsJudgesRequest,
    FansVsJudgesRound,
} from '@/shared/api/mock/fans-vs-judges/fans-vs-judges';
import { mirrorFansVsJudges } from '@/shared/api/mock/fans-vs-judges/mirror-fans-vs-judges';
import { seedJudges } from '@/shared/api/mock/round-scoring/round-scoring-data';

const FAN_COUNT = 1204;
const LIVE_COUNT = 846;
const AFTER_COUNT = 358;
const LOW_CONTROVERSY_PERCENT = 55;
const MEDIUM_CONTROVERSY_PERCENT = 40;

function share(left: number, draw: number, right: number): FanShare {
    return { leftPercent: left, drawPercent: draw, rightPercent: right };
}

function score(left: number, right: number): CardScore {
    return { left, right };
}

type RoundSeed = Omit<FansVsJudgesRound, 'round'>;

const ROUND_SEEDS: readonly [RoundSeed, ...RoundSeed[]] = [
    {
        fans: share(78, 0, 22),
        live: share(80, 0, 20),
        after: share(74, 0, 26),
        tenEightPercent: 6,
        judges: [score(10, 9), score(10, 9), score(10, 9)],
    },
    {
        fans: share(42, 0, 58),
        live: share(40, 0, 60),
        after: share(47, 0, 53),
        tenEightPercent: 14,
        judges: [score(9, 10), score(9, 10), score(9, 10)],
    },
    {
        fans: share(71, 24, 5),
        live: share(73, 22, 5),
        after: share(66, 27, 7),
        tenEightPercent: 9,
        judges: [score(10, 8), score(9, 9), score(10, 8)],
    },
];

const TOTAL = share(61, 9, 30);
const LIVE_TOTAL = share(64, 8, 28);
const AFTER_TOTAL = share(57, 10, 33);
const CARD_PERCENTS = [38, 23, 9, 21, 9] as const;

const EVEN_ROUND = score(10, 10);

function judgeRoundCards(
    roundCount: number,
    totals: readonly CardScore[],
): CardScore[][] {
    return totals.map((total, judge) => {
        const cards = Array.from(
            { length: roundCount - 1 },
            (_, index) => ROUND_SEEDS[index]?.judges[judge] ?? EVEN_ROUND,
        );
        const used = cards.reduce(
            (sum, card) => score(sum.left + card.left, sum.right + card.right),
            score(0, 0),
        );
        return [
            ...cards,
            score(total.left - used.left, total.right - used.right),
        ];
    });
}

function seedRounds(
    roundCount: number,
    judges: readonly CardScore[],
): FansVsJudgesRound[] {
    const judgeCards = judgeRoundCards(roundCount, judges);
    return Array.from({ length: roundCount }, (_, index) => {
        const seed = ROUND_SEEDS[index % ROUND_SEEDS.length] ?? ROUND_SEEDS[0];
        return {
            round: index + 1,
            ...seed,
            judges: judgeCards.map(cards => cards[index] ?? EVEN_ROUND),
        };
    });
}

function seedCards(top: CardScore): FanCardShare[] {
    const even = Math.round((top.left + top.right) / 2);
    const cards = [
        top,
        score(top.left, top.right + 1),
        score(even, even),
        score(top.right + 1, top.left),
        score(top.right, top.left),
    ];
    return cards.map((card, index) => ({
        card,
        percent: CARD_PERCENTS[index] ?? 0,
    }));
}

function findSwingRound(rounds: readonly FansVsJudgesRound[]): number | null {
    if (rounds.length < 2) return null;
    const gap = ({ fans }: FansVsJudgesRound) =>
        Math.abs(fans.leftPercent - fans.rightPercent);
    return rounds.reduce((closest, round) =>
        gap(round) < gap(closest) ? round : closest,
    ).round;
}

function controversyOf(winnerPercent: number): Controversy {
    if (winnerPercent >= LOW_CONTROVERSY_PERCENT) return 'low';
    return winnerPercent >= MEDIUM_CONTROVERSY_PERCENT ? 'medium' : 'high';
}

export function seedFansVsJudges({
    fightId,
    roundCount,
    winner,
}: FansVsJudgesRequest): FansVsJudges {
    const judges = seedJudges(roundCount, 'left');
    const rounds = seedRounds(roundCount, judges);
    const data: FansVsJudges = {
        fightId,
        controversy: controversyOf(TOTAL.leftPercent),
        fanCount: FAN_COUNT,
        liveCount: LIVE_COUNT,
        afterCount: AFTER_COUNT,
        total: TOTAL,
        liveTotal: LIVE_TOTAL,
        afterTotal: AFTER_TOTAL,
        rounds,
        swingRound: findSwingRound(rounds),
        cards: seedCards(judges[0] ?? score(0, 0)),
        judges,
    };
    return winner === 'right' ? mirrorFansVsJudges(data) : data;
}
