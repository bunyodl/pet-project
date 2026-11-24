import type { EventMediaLinkResponse } from '@/entities/event';

import { DetailsSection } from './details-section';
import { EventWatchRow } from './event-watch-row';

type WatchLink = Pick<EventMediaLinkResponse, 'platform' | 'linkURI'>;

export function EventWatchSection({ links }: { links: WatchLink[] }) {
    return (
        <DetailsSection title="Where to Watch">
            {links.map(link => (
                <EventWatchRow
                    key={link.linkURI}
                    platform={link.platform}
                    linkURI={link.linkURI}
                />
            ))}
        </DetailsSection>
    );
}
