import type { Href } from 'expo-router';

import { isFeatureEnabled } from '@/shared/config/feature-flags/is-feature-enabled';
import { type EventTab, type FighterTab, routes } from '@/shared/config/routes';

export const entityHref = {
    event: (slug: string, tab?: EventTab): Href | null =>
        isFeatureEnabled('eventDetails') ? routes.event(slug, tab) : null,
    fighter: (slug: string, tab?: FighterTab): Href | null =>
        isFeatureEnabled('fighters') ? routes.fighter(slug, tab) : null,
    organization: (slug: string): Href | null =>
        isFeatureEnabled('organizations') ? routes.organization(slug) : null,
};
