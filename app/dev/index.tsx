// Way A: the list finds its routes, every app/dev/*.tsx shows up by itself.
import { type Href, useRouter } from 'expo-router';
import { Pressable, ScrollView, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { toDevRouteLinks } from '@/shared/lib/dev-routes';

const links = toDevRouteLinks(require.context('./', false, /\.tsx$/).keys());

export default function DevScreens() {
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
                Dev screens
            </Text>
            {links.map(({ href, label }) => (
                <Pressable
                    key={href}
                    role="link"
                    className="border-border bg-card mb-2 rounded-lg border px-4 py-3 active:opacity-70"
                    onPress={() => router.push(href as Href)}
                >
                    <Text className="text-foreground text-base font-semibold">
                        {label}
                    </Text>
                    <Text className="text-muted-foreground text-sm">
                        {href}
                    </Text>
                </Pressable>
            ))}
        </ScrollView>
    );
}
