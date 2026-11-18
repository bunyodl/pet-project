import { type Href, Link } from 'expo-router';
import { View } from 'react-native';

import { PlaceholderView } from './placeholder-view';

// Every shell route, so each one can be opened before its screen task lands.
const SHELL_LINKS: Href[] = [
    '/events/sample-event',
    '/fighters/sample-fighter',
    '/organizations/sample-organization',
    '/about-us',
    '/privacy-policy',
    '/terms',
    '/me',
    '/me/settings',
    '/sign-in',
    '/sign-up',
    '/forgot-password',
    '/no-such-route' as Href,
];

export function HomePlaceholderView() {
    return (
        <PlaceholderView title="Home">
            <View className="items-center gap-2">
                {SHELL_LINKS.map(href => (
                    <Link
                        key={String(href)}
                        href={href}
                        className="text-primary text-sm underline"
                    >
                        {String(href)}
                    </Link>
                ))}
            </View>
        </PlaceholderView>
    );
}
