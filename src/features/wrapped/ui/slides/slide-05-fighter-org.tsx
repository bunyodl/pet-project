import { View } from 'react-native';

import { OrgMark } from '@/shared/ui/org-mark';
import { Text } from '@/shared/ui/text';

import type { WrappedSlideProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';
import { WrappedFace } from '../wrapped-face';
import { WrappedSlideLabel } from '../wrapped-slide-label';
import { WrappedStatCard } from '../wrapped-stat-card';

const COPY = {
    label: 'Your fighter of the year',
    picked: (picked: number, right: number) =>
        `Picked ${picked} times · right ${right} times`,
    record: (wins: number, losses: number) =>
        `You never picked against her. She went ${wins}-${losses} this year.`,
    organization: 'Most-followed organization',
    organizationMeta: (name: string, events: number) =>
        `${name} · ${events} events`,
};

export function SlideFighterOrg({ year }: WrappedSlideProps) {
    const pick = year.fighterOfTheYear;
    const organization = year.organizationOfTheYear;
    if (!pick) return null;

    return (
        <>
            <WrappedSlideLabel>{COPY.label}</WrappedSlideLabel>
            <WrappedEntrance
                kind="pop"
                delay={0.3}
                className="flex-row items-center gap-4"
            >
                <WrappedFace initials={pick.fighter.initials} />
                <View className="min-w-0 flex-1 gap-0.5">
                    <Text className="text-title text-on-dark leading-[1.1] font-bold tracking-normal">
                        {pick.fighter.name}
                    </Text>
                    <Text className="text-body text-on-dark-muted">
                        {COPY.picked(pick.timesPicked, pick.timesRight)}
                    </Text>
                </View>
            </WrappedEntrance>
            <WrappedEntrance kind="rise" delay={0.7}>
                <Text className="text-body-lg text-on-dark/78 leading-[1.5]">
                    {COPY.record(pick.record.wins, pick.record.losses)}
                </Text>
            </WrappedEntrance>
            {organization ? (
                <WrappedStatCard delay={1.1}>
                    <View className="flex-row items-center gap-3.5">
                        <OrgMark
                            aria-hidden
                            initials={organization.initials}
                            className="bg-on-dark"
                            textClassName="text-ink text-[17px]"
                        />
                        <View className="min-w-0 flex-1 gap-0.5">
                            <Text className="text-caption text-on-dark/70">
                                {COPY.organization}
                            </Text>
                            <Text className="text-section font-bold">
                                {COPY.organizationMeta(
                                    organization.name,
                                    organization.events,
                                )}
                            </Text>
                        </View>
                    </View>
                </WrappedStatCard>
            ) : null}
        </>
    );
}
