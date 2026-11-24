import { ExternalLink, Tv } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { getOpenableUrl, openLink } from '@/shared/lib/open-link';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

import { getLinkHost } from '../lib/get-link-host';

type EventWatchRowProps = { platform: string; linkURI: string };

export function EventWatchRow({ platform, linkURI }: EventWatchRowProps) {
    const openable = getOpenableUrl(linkURI) !== null;
    const host = getLinkHost(linkURI);

    return (
        <Pressable
            role={openable ? 'link' : undefined}
            aria-label={openable ? `Watch on ${platform}` : undefined}
            disabled={!openable}
            onPress={() => void openLink(linkURI)}
            className="border-border min-h-11 flex-row items-center gap-3 rounded-lg border px-3.5 py-3 active:opacity-70"
        >
            <View className="bg-surface size-10 items-center justify-center rounded-[10px]">
                <Icon as={Tv} className="text-ink size-5" />
            </View>
            <View className="flex-1">
                <Text className="text-body text-ink font-semibold">
                    {platform}
                </Text>
                {host ? (
                    <Text className="text-caption text-text-muted">{host}</Text>
                ) : null}
            </View>
            {openable ? (
                <Icon as={ExternalLink} className="text-text-muted size-4.5" />
            ) : null}
        </Pressable>
    );
}
