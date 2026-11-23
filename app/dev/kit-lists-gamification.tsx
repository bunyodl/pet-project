import { type ReactNode, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Button } from '@/shared/ui/button';
import { ListRow } from '@/shared/ui/list-row';
import { OrgMark } from '@/shared/ui/org-mark';
import { Progress } from '@/shared/ui/progress';
import {
    SettingsGroup,
    SettingsRow,
    SettingsStatus,
} from '@/shared/ui/settings-group';
import { StoryProgress, StoryTapZones } from '@/shared/ui/story-progress';
import { Switch } from '@/shared/ui/switch';
import { Text } from '@/shared/ui/text';
import { TIER_NAMES, TierMedal, XpBar } from '@/shared/ui/tier-medal';

const SLIDES = 10;
const MEDAL_SIZES = [34, 56, 72, 96, 136];

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Text className="text-card-title font-semibold">{title}</Text>
            {children}
        </View>
    );
}

function FollowPill({ following }: { following: boolean }) {
    return (
        <Button
            size="sm"
            shape="pill"
            variant={following ? 'outline' : 'default'}
            aria-pressed={following}
        >
            {following ? 'Following' : 'Follow'}
        </Button>
    );
}

function Lists() {
    return (
        <Section title="List rows">
            <ListRow
                href="/dev"
                leading={
                    <Avatar>
                        <AvatarFallback>MR</AvatarFallback>
                    </Avatar>
                }
                title="Marco Reyes"
                titleBadge={
                    <View className="bg-gold-bg h-4.5 justify-center rounded-sm px-2">
                        <Text className="text-gold-text text-[10px] leading-none font-bold">
                            CHAMP
                        </Text>
                    </View>
                }
                meta="14-2-0 · Lightweight · Gut Check"
                trailing={<FollowPill following />}
            />
            <ListRow
                href="/dev"
                leading={<OrgMark initials="GC" />}
                title="Gut Check"
                meta="MMA · Texas · 42 events"
                trailing={<FollowPill following={false} />}
            />
            <ListRow
                variant="event"
                href="/dev"
                leading={
                    <View className="bg-navy greyball-border h-21 w-16 rounded-none" />
                }
                eyebrow="Sat, Dec 5 · 7:00 PM"
                title="Gut Check 42"
                meta="Gut Check · MMA · Dallas, TX"
            />
        </Section>
    );
}

function Settings() {
    const [faceId, setFaceId] = useState(true);
    return (
        <View className="bg-surface-subtle -mx-4 gap-6 px-4 py-4">
            <SettingsGroup title="Sign-in">
                <SettingsRow label="Password" value="Change" href="/dev" />
                <SettingsRow
                    label="Two-Factor Authentication"
                    href="/dev"
                    trailing={<SettingsStatus tone="action" label="Set Up" />}
                />
                <SettingsRow
                    label="Face ID"
                    trailing={
                        <Switch
                            checked={faceId}
                            onCheckedChange={setFaceId}
                            aria-label="Face ID"
                        />
                    }
                />
                <SettingsRow
                    label="Predictions"
                    trailing={<SettingsStatus tone="on" label="On" />}
                />
                <SettingsRow label="Edit Profile" offline onPress={() => {}} />
            </SettingsGroup>
            <SettingsGroup title="Units">
                <SettingsRow label="Units" value="Automatic" href="/dev" />
                <SettingsRow label="Language" value="English" href="/dev" />
            </SettingsGroup>
        </View>
    );
}

function Gamification() {
    return (
        <>
            <Section title="Tier medals, row of six">
                <View className="flex-row items-start gap-1.5">
                    {TIER_NAMES.map(tier => (
                        <TierMedal key={tier} tier={tier} />
                    ))}
                </View>
            </Section>
            <Section title="Tier medal sizes">
                <View className="flex-row flex-wrap items-end gap-4">
                    {MEDAL_SIZES.map(size => (
                        <TierMedal key={size} tier="Contender" size={size} />
                    ))}
                </View>
            </Section>
            <Section title="XP bar">
                <XpBar
                    value={72}
                    label="Contender · 4,820 XP"
                    remaining="1,880 XP to Challenger"
                />
                <Progress value={0} />
                <Progress value={40} />
                <Progress value={100} />
            </Section>
        </>
    );
}

function Story() {
    const [index, setIndex] = useState(2);
    const [paused, setPaused] = useState(false);
    const next = () => setIndex(i => Math.min(i + 1, SLIDES - 1));
    const back = () => setIndex(i => Math.max(i - 1, 0));

    return (
        <Section title="Story progress">
            <StoryTapZones
                onNext={next}
                onBack={back}
                onHold={() => setPaused(true)}
                onRelease={() => setPaused(false)}
                className="bg-navy gap-3 rounded-2xl p-3.5"
            >
                <StoryProgress
                    count={SLIDES}
                    index={index}
                    paused={paused}
                    onFinish={next}
                />
                <View className="h-40 items-center justify-center">
                    <Text className="text-on-dark text-body-sm">
                        {`Slide ${index + 1} of ${SLIDES}${paused ? ' · paused' : ''}`}
                    </Text>
                </View>
            </StoryTapZones>
            <Button
                variant="outline"
                onPress={() => setPaused(value => !value)}
            >
                {paused ? 'Resume' : 'Pause'}
            </Button>
        </Section>
    );
}

export default function KitListsGamification() {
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
            <Lists />
            <Section title="Settings groups">
                <Settings />
            </Section>
            <Gamification />
            <Story />
        </ScrollView>
    );
}
