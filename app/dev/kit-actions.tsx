import {
    Bell,
    Bookmark,
    ChevronLeft,
    ExternalLink,
    Plus,
    Share,
    Ticket,
} from 'lucide-react-native';
import { type ReactNode, useState } from 'react';
import { ScrollView, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';
import { IconButton } from '@/shared/ui/icon-button';
import { Pill } from '@/shared/ui/pill';
import { Text } from '@/shared/ui/text';

const VARIANTS = ['primary', 'ink', 'outline', 'ghost', 'danger'] as const;

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <View className="gap-3">
            <Text className="text-card-title font-semibold">{title}</Text>
            {children}
        </View>
    );
}

function Caption({ text }: { text: string }) {
    return <Text className="text-caption text-text-muted">{text}</Text>;
}

function Row({ children }: { children: ReactNode }) {
    return (
        <View className="flex-row flex-wrap items-center gap-3">
            {children}
        </View>
    );
}

function Buttons() {
    const [loading, setLoading] = useState(true);

    return (
        <Section title="Button">
            <Caption text="default 52: primary, ink, outline, ghost, danger" />
            <Row>
                {VARIANTS.map(variant => (
                    <Button key={variant} variant={variant}>
                        {variant}
                    </Button>
                ))}
            </Row>
            <Caption text="icon before the label (18), external-link after" />
            <Row>
                <Button>
                    <Icon as={Ticket} strokeWidth={2} />
                    Get Tickets
                    <Icon as={ExternalLink} strokeWidth={2} />
                </Button>
                <Button variant="outline">
                    <Icon as={Plus} strokeWidth={2.2} />
                    Follow
                </Button>
            </Row>
            <Caption text="cta 56, full width" />
            <Button size="cta">Lock In Reyes by Decision</Button>
            <Caption text="48 (dialogs, profile Follow)" />
            <Row>
                <Button size="xl" variant="outline">
                    Cancel
                </Button>
                <Button size="xl" variant="danger">
                    Clear
                </Button>
            </Row>
            <Caption text="disabled: surface ground, text-disabled label" />
            <Row>
                {VARIANTS.map(variant => (
                    <Button key={variant} variant={variant} disabled>
                        {variant}
                    </Button>
                ))}
            </Row>
            <Caption text="loading: width kept, tap to toggle" />
            <Row>
                <Button loading={loading} onPress={() => setLoading(v => !v)}>
                    Set Reminder
                </Button>
                <Button
                    variant="ink"
                    loading={loading}
                    onPress={() => setLoading(v => !v)}
                >
                    Sign In
                </Button>
                <Button
                    variant="outline"
                    loading={loading}
                    onPress={() => setLoading(v => !v)}
                >
                    Copy
                </Button>
            </Row>
            <Caption text="white, on navy" />
            <View className="bg-navy gap-3 rounded-lg p-4">
                <Button variant="white" size="cta">
                    <Icon as={Share} strokeWidth={2} />
                    Share My Year
                </Button>
                <Button variant="white" disabled>
                    Disabled
                </Button>
            </View>
        </Section>
    );
}

function Pills() {
    const [following, setFollowing] = useState(false);

    return (
        <Section title="Pill">
            <Caption text="36: primary, off, outline" />
            <Row>
                <Pill>Follow</Pill>
                <Pill variant="off">Following</Pill>
                <Pill variant="outline">Paste Code</Pill>
            </Row>
            <Caption text="30: Set Up" />
            <Row>
                <Pill size="sm">Set Up</Pill>
                <Pill size="sm" variant="off">
                    Set Up
                </Pill>
                <Pill size="sm" variant="outline">
                    Set Up
                </Pill>
            </Row>
            <Caption text="44: Predict, and disabled offline (full width)" />
            <Pill size="lg" className="w-full">
                Predict · 72% Reyes
            </Pill>
            <Pill size="lg" variant="off" disabled className="w-full">
                Predict · needs a connection
            </Pill>
            <Caption text="toggle: tap" />
            <Row>
                <Pill
                    variant={following ? 'off' : 'primary'}
                    pressed={following}
                    onPress={() => setFollowing(v => !v)}
                >
                    {following ? 'Following' : 'Follow'}
                </Pill>
                <Pill disabled>Follow</Pill>
            </Row>
        </Section>
    );
}

function IconButtons() {
    const [saved, setSaved] = useState(false);

    return (
        <Section title="IconButton">
            <Caption text="44 on white" />
            <Row>
                <IconButton icon={ChevronLeft} label="Back" />
                <IconButton icon={Share} label="Share" />
                <IconButton icon={Bell} label="Notifications" />
            </Row>
            <Caption text="dark and saved, on navy (tap the last to toggle)" />
            <View className="bg-navy flex-row items-center gap-3 rounded-lg p-3">
                <IconButton icon={Share} label="Share event" variant="dark" />
                <IconButton icon={Bookmark} label="Save event" variant="dark" />
                <IconButton
                    icon={Bookmark}
                    label={saved ? 'Remove from saved' : 'Save event'}
                    variant={saved ? 'saved' : 'dark'}
                    pressed={saved}
                    onPress={() => setSaved(v => !v)}
                />
                <IconButton
                    icon={Bookmark}
                    label="Remove from saved"
                    variant="saved"
                    pressed
                />
            </View>
        </Section>
    );
}

export default function KitActions() {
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
            <Text className="text-page-title font-semibold">Actions</Text>
            <Buttons />
            <Pills />
            <IconButtons />
        </ScrollView>
    );
}
