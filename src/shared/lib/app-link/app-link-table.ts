import { routes } from '@/shared/config/routes';

export interface AppLinkRow {
    path: string;
    queryKeys: readonly string[];
}

function pathOf(href: string | { pathname: string }): string {
    const value = typeof href === 'string' ? href : href.pathname;
    return value.split('?')[0] ?? value;
}

const param = (name: string) => `[${name}]`;

export const APP_SCHEMES = ['greyball', 'greyball-dev', 'greyball-stage'];

export const APP_LINK_TABLE: readonly AppLinkRow[] = [
    { path: routes.home, queryKeys: [] },
    { path: routes.eventsHub, queryKeys: [] },
    { path: pathOf(routes.event(param('eventSlug'))), queryKeys: ['tab'] },
    { path: pathOf(routes.fight(param('fightId'))), queryKeys: [] },
    {
        path: pathOf(routes.fighter(param('fighterSlug'))),
        queryKeys: ['tab'],
    },
    {
        path: pathOf(routes.organization(param('organizationSlug'))),
        queryKeys: [],
    },
    { path: routes.explore.index, queryKeys: [] },
    { path: routes.me, queryKeys: [] },
    { path: routes.achievements, queryKeys: [] },
    { path: routes.notifications, queryKeys: [] },
    { path: routes.leaderboard, queryKeys: [] },
    { path: pathOf(routes.resetPassword('')), queryKeys: ['token'] },
    { path: routes.verifyEmail, queryKeys: ['token', 'error'] },
    { path: routes.wrapped.invite, queryKeys: [] },
    { path: pathOf(routes.recap(param('eventSlug'))), queryKeys: [] },
];
