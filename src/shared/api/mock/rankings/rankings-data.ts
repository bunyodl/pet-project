import type {
    RankedFighter,
    RankMovement,
    WeightClassRanking,
} from '@/shared/api/mock/rankings/rankings';

const SAME: RankMovement = { kind: 'same' };
const NEW: RankMovement = { kind: 'new' };
const up = (places: number): RankMovement => ({ kind: 'up', places });
const down = (places: number): RankMovement => ({ kind: 'down', places });

type Row = [name: string, record: string, movement: RankMovement];

function slugOf(name: string): string {
    return name
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .toLowerCase()
        .replace(/[^a-z]+/g, '-');
}

function ranking(
    weightClass: string,
    organization: string,
    champion: [name: string, record: string, titleDefenses: number],
    rows: Row[],
): WeightClassRanking {
    const [championName, championRecord, titleDefenses] = champion;
    const fighters: RankedFighter[] = rows.map(
        ([name, record, movement], index) => ({
            rank: index + 1,
            slug: slugOf(name),
            name,
            record,
            movement,
        }),
    );
    return {
        weightClass,
        organization,
        sourceUrl: `https://rankings.example.com/${slugOf(weightClass)}`,
        updatedAt: '2026-11-18',
        champion: {
            slug: slugOf(championName),
            name: championName,
            record: championRecord,
            titleDefenses,
        },
        fighters,
    };
}

export const rankingsData: WeightClassRanking[] = [
    ranking(
        'Flyweight',
        'Stellar Fights',
        ['Aiko Tanaka', '11-1-0', 1],
        [
            ['Mateo Ruiz', '9-2-0', SAME],
            ['Hiro Sato', '8-1-0', up(1)],
            ['Pedro Lima', '10-4-0', down(1)],
            ['Omar Haddad', '7-2-0', up(2)],
            ['Kenji Mori', '8-3-0', SAME],
            ['Luis Navarro', '6-1-0', NEW],
            ['Ivan Petrov', '9-5-0', down(2)],
            ['Dario Costa', '7-4-1', down(1)],
        ],
    ),
    ranking(
        'Bantamweight',
        'Gut Check',
        ['Samira Khoury', '13-1-0', 3],
        [
            ['Jonas Weber', '11-3-0', up(1)],
            ['Andre Silva', '12-4-0', down(1)],
            ['Ravi Menon', '9-2-0', SAME],
            ['Tobias Lund', '10-3-1', up(3)],
            ['Yusuf Demir', '8-2-0', NEW],
            ['Carlos Vega', '9-5-0', down(2)],
            ['Nico Bianchi', '7-3-0', SAME],
            ['Felix Mark', '8-4-0', down(1)],
        ],
    ),
    ranking(
        'Featherweight',
        'Gut Check',
        ['Diego Herrera', '15-2-0', 2],
        [
            ['Liam Brennan', '12-3-0', SAME],
            ['Anton Kovac', '11-2-0', up(2)],
            ['Malik Thompson', '13-5-0', down(1)],
            ['Sven Olsen', '9-1-0', up(1)],
            ['Rafael Duarte', '10-4-0', down(1)],
            ['Eddie Park', '8-2-0', NEW],
            ['Tariq Nasser', '9-4-0', SAME],
            ['Hugo Laurent', '7-3-0', down(2)],
        ],
    ),
    ranking(
        'Lightweight',
        'Gut Check',
        ['Marco Reyes', '14-2-0', 2],
        [
            ['Daniel Okafor', '12-3-0', SAME],
            ['Tomás Aguilar', '11-4-1', up(2)],
            ['Chris Bauer', '9-4-0', down(1)],
            ['Jake Morrison', '8-2-0', down(1)],
            ['Eli Brooks', '10-5-0', SAME],
            ['Ryan Pike', '7-3-0', up(1)],
            ['Lucas Ferreira', '5-2-0', NEW],
            ['Sam Kowalski', '9-6-0', down(2)],
        ],
    ),
    ranking(
        'Welterweight',
        'Stellar Fights',
        ['Viktor Sorokin', '16-3-0', 4],
        [
            ['Brandon Cole', '13-2-0', up(1)],
            ['Nate Alvarez', '12-4-0', down(1)],
            ['Idris Mensah', '10-1-0', up(2)],
            ['Gabriel Rocha', '11-5-0', SAME],
            ['Owen Gallagher', '9-3-0', down(1)],
            ['Kai Nakamura', '8-2-0', NEW],
            ['Peter Novak', '10-6-0', SAME],
            ['Zane Mitchell', '7-4-0', down(2)],
        ],
    ),
    ranking(
        'Middleweight',
        'Apex Combat League',
        ['Elias Brandt', '17-2-0', 3],
        [
            ['Marcus Hale', '14-3-0', SAME],
            ['Dmitri Volkov', '12-2-0', up(1)],
            ['Terrence Wade', '13-5-0', down(1)],
            ['Sergio Molina', '10-3-0', up(2)],
            ['Callum Reid', '11-4-0', down(1)],
            ['Abdul Karim', '8-1-0', NEW],
            ['Jorge Salazar', '9-5-0', SAME],
            ['Henrik Berg', '9-6-0', down(2)],
        ],
    ),
    ranking(
        'Light Heavyweight',
        'Apex Combat League',
        ['Roman Zielinski', '15-4-0', 1],
        [
            ['Darius Cole', '12-3-0', up(2)],
            ['Pavel Horak', '11-2-0', SAME],
            ['Anthony Reyes', '13-6-0', down(2)],
            ['Kwame Boateng', '9-2-0', up(1)],
            ['Stefan Marin', '10-4-0', down(1)],
            ['Jamal Whitaker', '8-3-0', SAME],
            ['Lars Eriksen', '7-2-0', NEW],
            ['Giorgi Beridze', '9-5-0', down(1)],
        ],
    ),
];
