import { View } from 'react-native';

import { OrgMark } from '@/shared/ui/org-mark';
import { Text } from '@/shared/ui/text';

import { FIGHTER_OF_THE_YEAR_COPY as COPY } from '../../config/fighter-of-the-year';
import { fighterRecordLine } from '../../lib/fighter-record-line';
import type { WrappedSlideProps } from '../../types/wrapped-slide.type';
import { WrappedEntrance } from '../wrapped-entrance';
import { WrappedFace } from '../wrapped-face';
import { WrappedSlideLabel } from '../wrapped-slide-label';
import { WrappedStatCard } from '../wrapped-stat-card';

export function SlideFighterOrg({ year }: WrappedSlideProps) {
    const pick = year.fighterOfTheYear;
    const organization = year.organizationOfTheYear;
    if (!pick) {
        return null;
    }

    return (
        <>
            <WrappedSlideLabel>{COPY.label}</WrappedSlideLabel>
            <WrappedEntrance kind="pop" delay={0.3} className="flex-row items-center gap-4">
                <WrappedFace initials={pick.fighter.initials} />
                <View className="min-w-0 flex-1 gap-0.5">
                    <Text className="text-title text-on-dark leading-[1.1] font-extrabold tracking-normal">
                        {pick.fighter.name}
                    </Text>
                    <Text className="text-body text-on-dark-muted">
                        {COPY.picked(pick.timesPicked, pick.timesRight)}
                    </Text>
                </View>
            </WrappedEntrance>
            <WrappedEntrance kind="rise" delay={0.7}>
                <Text className="text-body-lg text-on-dark/78 leading-[1.5]">
                    {fighterRecordLine(pick)}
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
                                {COPY.organizationMeta(organization.name, organization.events)}
                            </Text>
                        </View>
                    </View>
                </WrappedStatCard>
            ) : null}
        </>
    );
}
