import ExternalLink from 'lucide-react-native/icons/external-link';

import { openLink } from '@/shared/lib/open-link';
import { Button } from '@/shared/ui/button';
import { Icon } from '@/shared/ui/icon';

export function WebsiteButton({ url }: { url: string }) {
    return (
        <Button
            size="xl"
            variant="outline"
            role="link"
            aria-label="Website, opens in the browser"
            onPress={() => void openLink(url)}
            className="flex-1 rounded-lg"
            textClassName="text-body font-medium"
        >
            Website
            <Icon as={ExternalLink} className="size-[15px]" />
        </Button>
    );
}
