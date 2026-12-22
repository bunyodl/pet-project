import { Calendar, Trophy, User } from 'lucide-react-native';
import { View } from 'react-native';

import { routes } from '@/shared/config/routes';

import { OrgsIcon } from './orgs-icon';
import { QuickLinkTile } from './quick-link-tile';

export function HomeQuickLinks() {
    return (
        <View
            role="navigation"
            aria-label="Quick links"
            className="flex-row gap-2 px-4 pt-6"
        >
            <QuickLinkTile
                flag="events"
                href={routes.eventsHub}
                label="Events"
                icon={Calendar}
            />
            <QuickLinkTile
                flag="fighters"
                href={routes.explore.fighters}
                label="Fighters"
                icon={User}
            />
            <QuickLinkTile
                flag="organizations"
                href={routes.explore.organizations}
                label="Orgs"
                icon={OrgsIcon}
            />
            <QuickLinkTile
                flag="rankings"
                href={routes.rankings}
                label="Rankings"
                icon={Trophy}
            />
        </View>
    );
}
