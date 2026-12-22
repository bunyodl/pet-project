import { useRouter } from 'expo-router';
import { Pressable, ScrollView, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { routes } from '@/shared/config/routes';
import { APP_LINK_TABLE } from '@/shared/lib/app-link/app-link-table';
import { resolveAppLink } from '@/shared/lib/app-link/resolve-app-link';

const EVENT_SLUG = 'ufc-fight-night-whittaker-vs-chimaev-59719';

const SAMPLE_PARAMS: Record<string, string> = {
    '[eventSlug]': EVENT_SLUG,
    '[fightId]': '516643',
    '[fighterSlug]': 'robert-whittaker-97289',
    '[organizationSlug]': 'ultimate-fighting-championship-20',
};

const EMAIL_LINKS: Record<string, string> = {
    '/reset-password': 'greyball-dev://reset-password?token=sample-token',
    '/verify-email': 'greyball-dev://verify-email?token=sample-token',
};

const sampleOf = (path: string) =>
    EMAIL_LINKS[path] ??
    path.replace(/\[[A-Za-z]+\]/g, name => SAMPLE_PARAMS[name] ?? name);

type Case = { link: string; target: string; note?: string };

const toCase = (link: string): Case => ({
    link,
    target: resolveAppLink(link),
});

const CASES: Case[] = [
    ...APP_LINK_TABLE.map(row => toCase(sampleOf(row.path))),
    toCase('/no-such-page'),
    toCase(`/events/${EVENT_SLUG}?x=1`),
    toCase('//evil.example'),
    toCase('javascript:alert(1)'),
    toCase('https://evil.example/events-hub'),
    toCase('/sign-in?redirect=https://evil.example'),
    {
        link: '/penalty/intro',
        target: routes.penalty.intro,
        note: 'flag off (penalties), pushed without the resolver: Stack.Protected opens Home',
    },
];

export default function DevLinks() {
    const router = useRouter();
    const insets = useSafeAreaInsets();
    return (
        <ScrollView
            className="bg-background flex-1"
            contentContainerStyle={{
                paddingTop: insets.top + 16,
                paddingBottom: insets.bottom + 16,
                paddingHorizontal: 16,
            }}
        >
            <Text className="text-foreground mb-4 text-2xl font-bold">
                App links
            </Text>
            {CASES.map(({ link, target, note }) => (
                <Pressable
                    key={link}
                    role="link"
                    className="border-border bg-card mb-2 rounded-lg border px-4 py-3 active:opacity-70"
                    onPress={() => router.push(routes.fromPath(target))}
                >
                    <Text className="text-foreground text-base font-semibold">
                        {link}
                    </Text>
                    <Text className="text-muted-foreground text-sm">
                        {`→ ${target}`}
                    </Text>
                    {note ? (
                        <Text className="text-muted-foreground text-sm">
                            {note}
                        </Text>
                    ) : null}
                </Pressable>
            ))}
        </ScrollView>
    );
}
