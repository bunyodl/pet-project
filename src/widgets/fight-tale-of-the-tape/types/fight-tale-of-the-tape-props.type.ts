export interface TapeFighter {
    record: string | null;
    age: string | null;
    height: string | null;
    reach: string | null;
    stance: string | null;
}

export interface FightTaleOfTheTapeProps {
    fighters: readonly [TapeFighter, TapeFighter];
}
