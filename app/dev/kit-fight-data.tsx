import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BoutCard } from '@/entities/event';

import { BonusChips } from '@/shared/ui/bonus-chips';
import { Countdown } from '@/shared/ui/countdown';
import { FanSplit } from '@/shared/ui/fan-split';
import { ResultRow } from '@/shared/ui/result-row';
import { ScoreRow } from '@/shared/ui/score-row';
import { StatSplit } from '@/shared/ui/stat-split';
import { Typography } from '@/shared/ui/typography-comp';

const HOUR = 3_600_000;
const START = Date.UTC(2026, 11, 5, 19);
const REYES = { name: 'Marco Reyes', record: '14-2-0' };
const OKAFOR = { name: 'Daniel Okafor', record: '12-3-0' };
const REYES_LINK = { ...REYES, href: '/fighters/reyes' } as const;
const OKAFOR_LINK = { ...OKAFOR, href: '/fighters/okafor' } as const;
const VOLKOV = { name: 'Dmitri Volkov', record: '10-1-0' };
const BAUER = { name: 'Chris Bauer', record: '9-4-0' };

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Typography variant="label-caps">{title}</Typography>
            {children}
        </View>
    );
}

export default function KitFightData() {
    const insets = useSafeAreaInsets();

    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerClassName="gap-8 px-4"
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 32,
            }}
        >
            <Section title="BoutCard">
                <BoutCard
                    variant="main"
                    label="Main Event · Lightweight · 5 Rounds"
                    fighterA={REYES}
                    fighterB={OKAFOR}
                    predictLabel="Predict · 72% Reyes"
                    onOpenFight={() => {}}
                />
                <BoutCard
                    variant="main"
                    label="Fighters link to their pages"
                    fighterA={REYES_LINK}
                    fighterB={OKAFOR_LINK}
                    onOpenFight={() => {}}
                />
                <BoutCard
                    variant="co-main"
                    label="Co-Main · Welterweight · 3 Rounds"
                    fighterA={VOLKOV}
                    fighterB={BAUER}
                    predictLabel="Predict · 55% Volkov"
                    onOpenFight={() => {}}
                />
                <BoutCard
                    variant="compact"
                    label="Welterweight · 3 Rounds"
                    fighterA={VOLKOV}
                    fighterB={BAUER}
                    predictLabel="Predict"
                />
                <BoutCard
                    variant="compact"
                    label="Flyweight · 3 Rounds"
                    fighterA={REYES}
                    fighterB={OKAFOR}
                />
                <BoutCard
                    variant="cancelled"
                    label="Bantamweight · 3 Rounds"
                    fighterA={VOLKOV}
                    fighterB={BAUER}
                    reason="Silva withdrew with an injury"
                />
                <BoutCard
                    variant="dark"
                    label="Main Event · Lightweight · 5 Rounds"
                    fighterA={REYES}
                    fighterB={OKAFOR}
                    predictLabel="Predict · 72% Reyes"
                />
            </Section>

            <Section title="ScoreRow">
                <ScoreRow
                    leftScore={10}
                    rightScore={9}
                    max={10}
                    label="Round 1"
                />
                <ScoreRow
                    leftScore={9}
                    rightScore={10}
                    max={10}
                    label="Round 2"
                />
                <ScoreRow
                    leftScore={9}
                    rightScore={9}
                    max={10}
                    label="Round 3"
                />
                <ScoreRow
                    leftScore={29}
                    rightScore={27}
                    max={30}
                    label="Total"
                />
            </Section>

            <Section title="StatSplit">
                <StatSplit
                    label="Sig. strikes"
                    left={21}
                    right={12}
                    leftText="21/48"
                    rightText="12/39"
                />
                <StatSplit
                    label="Control time"
                    left={102}
                    right={10}
                    leftText="1:42"
                    rightText="0:10"
                />
                <StatSplit label="Knockdowns" left={0} right={0} />
                <StatSplit label="Takedowns" left={2} right={2} />
                <StatSplit label="Reversals" left={0} right={3} />
            </Section>

            <Section title="FanSplit">
                <FanSplit
                    leftPercent={71}
                    drawPercent={24}
                    rightPercent={5}
                    label="Round 3"
                />
                <FanSplit
                    leftPercent={28}
                    rightPercent={72}
                    label="Community · 412 picks"
                />
            </Section>

            <Section title="Countdown">
                <Countdown
                    startsAt={START}
                    now={START - (13 * 24 + 4) * HOUR - 32 * 60_000}
                    title="Reyes vs. Okafor"
                />
                <Countdown
                    startsAt={START}
                    now={START - 4 * HOUR - 32 * 60_000}
                    title="Reyes vs. Okafor"
                />
                <Countdown
                    startsAt={START}
                    now={START - 45 * 60_000}
                    subline="Picks lock in 45 min · 4 of 11 picked"
                />
                <Countdown
                    startsAt={START}
                    now={START + HOUR}
                    subline="Prelims underway · Bout 3 of 11"
                />
                <Countdown
                    variant="row"
                    startsAt={START}
                    now={START - (13 * 24 + 4) * HOUR - 32 * 60_000}
                />
            </Section>

            <Section title="BonusChips">
                <BonusChips winnerXp={10} methodXp={5} underdogXp={5} />
                <BonusChips winnerXp={10} methodXp={5} />
            </Section>

            <Section title="ResultRow">
                <ResultRow
                    label="Main Event · Lightweight"
                    winnerName="M. Reyes"
                    loserName="D. Okafor"
                    method="Decision (Split) · R5 5:00"
                    pick="right"
                    onPress={() => {}}
                />
                <ResultRow
                    label="Co-Main · Welterweight"
                    winnerName="D. Volkov"
                    loserName="C. Bauer"
                    method="KO/TKO · R2 3:12"
                    pick="wrong"
                />
                <ResultRow
                    draw
                    label="Bantamweight"
                    winnerName="A. Nurlanova"
                    loserName="R. Castillo with a long name"
                    method="Draw (Majority) · R3 5:00"
                    pick="wrong"
                />
                <ResultRow
                    draw
                    label="Lightweight"
                    winnerName="M. Reyes"
                    loserName="D. Okafor"
                    method="No Contest · R2 1:12"
                />
                <ResultRow
                    label="Flyweight"
                    winnerName="A. Nurlanova"
                    loserName="R. Castillo"
                    method="Submission · R1 2:40"
                />
            </Section>
        </ScrollView>
    );
}
