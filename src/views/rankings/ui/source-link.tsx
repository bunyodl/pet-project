import ExternalLink from 'lucide-react-native/icons/external-link';
import { Pressable } from 'react-native';

import { openLink } from '@/shared/lib/open-link';
import { Icon } from '@/shared/ui/icon';
import { Text } from '@/shared/ui/text';

interface SourceLinkProps {
    organization: string;
    url: string;
}

export function SourceLink({ organization, url }: SourceLinkProps) {
    return (
        <Pressable
            role="link"
            aria-label={`Source: ${organization}, opens the ranking page`}
            hitSlop={8}
            onPress={() => openLink(url)}
            className="mx-4 mt-4 min-h-11 flex-row items-center gap-1.5 self-start active:opacity-70"
        >
            <Text className="text-body-sm text-primary-text font-medium">
                Source: {organization}
            </Text>
            <Icon as={ExternalLink} className="text-primary-text size-3.5" />
        </Pressable>
    );
}
