import Bell from 'lucide-react-native/icons/bell';
import Calendar from 'lucide-react-native/icons/calendar';
import ChevronRight from 'lucide-react-native/icons/chevron-right';
import Search from 'lucide-react-native/icons/search';
import { type ReactNode, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Avatar, AvatarFallback } from '@/shared/ui/avatar';
import { Card } from '@/shared/ui/card';
import { Icon } from '@/shared/ui/icon';
import { Logo } from '@/shared/ui/logo';
import { OptionCard, OptionCardGroup } from '@/shared/ui/option-card';
import { OrgMark } from '@/shared/ui/org-mark';
import { Skeleton } from '@/shared/ui/skeleton';
import { Tag } from '@/shared/ui/tag';
import { Typography } from '@/shared/ui/typography-comp';

const TYPE_SAMPLES = [
    ['display', 'Welcome to Greyball'],
    ['title', 'Create Your Account'],
    ['page-title', 'Upcoming Events'],
    ['section', 'Fight Card'],
    ['card-title', 'Main Event'],
    ['label-caps', 'Notifications'],
    ['body-lg', 'Every fight, every pick, in one place.'],
    ['body', 'Reyes vs. Okafor'],
    ['body-sm', 'Reminder set for 30 minutes before.'],
    ['caption', '14-2-0 · Lightweight · Gut Check'],
    ['micro', 'Welterweight · 3 Rounds'],
    ['tab-label', 'Explore'],
    ['number-hero', '61%'],
    ['number-xl', '29-27'],
    ['number-lg', '1,880'],
    ['number-md', '10-9'],
    ['number-sm', '13d 04h 32m'],
] as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Typography variant="label-caps">{title}</Typography>
            {children}
        </View>
    );
}

const STACKED_FIGHTERS = [
    { id: 'MR', name: 'Marco Reyes', record: '14-2-0', underdog: false },
    { id: 'DO', name: 'Daniel Okafor', record: '12-3-0', underdog: true },
] as const;

function OptionCardSamples() {
    const [rowPick, setRowPick] = useState('ko');
    const [fighterPick, setFighterPick] = useState('MR');

    return (
        <>
            <OptionCardGroup aria-label="Method">
                <OptionCard
                    title="KO / TKO"
                    subtitle="Row layout"
                    selected={rowPick === 'ko'}
                    onSelect={() => setRowPick('ko')}
                />
                <OptionCard
                    title="Decision"
                    selected={rowPick === 'dec'}
                    onSelect={() => setRowPick('dec')}
                />
            </OptionCardGroup>
            <OptionCardGroup aria-label="Winner" className="flex-row gap-2.5">
                {STACKED_FIGHTERS.map(fighter => (
                    <OptionCard
                        key={fighter.id}
                        layout="stacked"
                        title={fighter.name}
                        subtitle={fighter.record}
                        selected={fighterPick === fighter.id}
                        onSelect={() => setFighterPick(fighter.id)}
                        className="min-w-0 flex-1"
                        media={
                            <Avatar size="option">
                                <AvatarFallback>{fighter.id}</AvatarFallback>
                            </Avatar>
                        }
                    >
                        {fighter.underdog ? (
                            <Tag
                                variant="gold"
                                shape="pill"
                                label="Underdog"
                                className="self-center"
                            />
                        ) : null}
                    </OptionCard>
                ))}
            </OptionCardGroup>
        </>
    );
}

export default function KitBase() {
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
            <Section title="Typography">
                {TYPE_SAMPLES.map(([variant, sample]) => (
                    <View key={variant} className="gap-0.5">
                        <Typography variant="micro" className="text-text-muted">
                            {variant}
                        </Typography>
                        <Typography variant={variant} numberOfLines={1}>
                            {sample}
                        </Typography>
                    </View>
                ))}
            </Section>

            <Section title="Card">
                <Card>
                    <Typography variant="card-title">Default</Typography>
                    <Typography variant="body" className="text-text-secondary">
                        Padding 16, gap 12, 1px border, no shadow.
                    </Typography>
                </Card>
                <Card variant="main">
                    <Typography variant="card-title">Main</Typography>
                    <Typography variant="body" className="text-text-secondary">
                        Primary tint, Greyball corner.
                    </Typography>
                </Card>
                <Card variant="cancelled">
                    <Typography variant="card-title">Cancelled</Typography>
                    <Typography variant="body" className="text-text-muted">
                        Subtle ground, dashed border.
                    </Typography>
                </Card>
                <Card variant="dark">
                    <Typography variant="card-title">Dark</Typography>
                    <Typography variant="body" className="text-on-dark-muted">
                        Navy, no border, Greyball corner.
                    </Typography>
                </Card>
            </Section>

            <Section title="Avatar (34 / 52 / 60 / 64) and org mark">
                <View className="flex-row items-center gap-4">
                    <Avatar size="sm">
                        <AvatarFallback>AK</AvatarFallback>
                    </Avatar>
                    <Avatar>
                        <AvatarFallback>MR</AvatarFallback>
                    </Avatar>
                    <Avatar size="option">
                        <AvatarFallback>DO</AvatarFallback>
                    </Avatar>
                    <Avatar size="lg">
                        <AvatarFallback>MR</AvatarFallback>
                    </Avatar>
                    <OrgMark initials="GC" />
                </View>
            </Section>

            <Section title="Tag shapes (tag / pill)">
                <View className="flex-row flex-wrap items-center gap-2">
                    <Tag variant="gold" label="TITLE" />
                    <Tag variant="gold" shape="pill" label="Underdog" />
                    <Tag variant="blue" shape="pill" label="You" />
                    <Tag variant="win" shape="pill" label="W" />
                </View>
            </Section>

            <Section title="OptionCard (row / stacked)">
                <OptionCardSamples />
            </Section>

            <Section title="Logo">
                <View className="flex-row items-center gap-4">
                    <Logo variant="g" />
                    <View className="bg-navy rounded-xl p-4">
                        <Logo variant="white-g" />
                    </View>
                    <Logo variant="wordmark" />
                </View>
            </Section>

            <Section title="Icon (default 20, stroke 1.8 / 2)">
                <View className="flex-row items-center gap-4">
                    <Icon as={Bell} stroke="light" />
                    <Icon as={Bell} stroke="regular" />
                    <Icon as={Search} className="text-primary" />
                    <Icon as={Calendar} className="size-6" stroke="light" />
                    <Icon as={ChevronRight} className="text-text-muted size-4" />
                </View>
            </Section>

            <Section title="Skeleton (on surface)">
                <View className="flex-row items-center gap-3">
                    <Skeleton className="size-13 rounded-full" />
                    <View className="flex-1 gap-2">
                        <Skeleton className="h-4 w-3/5" />
                        <Skeleton className="h-3 w-2/5" />
                    </View>
                </View>
            </Section>
        </ScrollView>
    );
}
