import type { Href } from 'expo-router';

import { withRedirect } from '@/shared/config/with-redirect';

export type EventTab = 'card' | 'details' | 'results';
export type FighterTab = 'overview' | 'fights' | 'stats';
export type FansVsJudgesView = 'overview' | 'live' | 'cards';

function pathHref(path: string): Href {
    return path as never;
}

export const routes = {
    fromPath: (path: string): Href => pathHref(path),
    home: '/',
    eventsHub: '/events-hub',
    event: (slug: string, tab?: EventTab): Href =>
        pathHref(`/events/${slug}${tab ? `?tab=${tab}` : ''}`),
    fight: (id: string): Href => `/fights/${id}`,
    fighter: (slug: string, tab?: FighterTab): Href =>
        pathHref(`/fighters/${slug}${tab ? `?tab=${tab}` : ''}`),
    organization: (slug: string): Href => `/organizations/${slug}`,
    explore: {
        index: '/explore',
        events: '/explore/events',
        fighters: '/explore/fighters',
        organizations: '/explore/organizations',
    },
    rankings: '/rankings',
    leaderboard: '/leaderboard',
    notifications: '/notifications',
    me: '/me',
    editProfile: '/me/edit',
    predictions: '/me/predictions',
    achievements: '/me/achievements',
    saved: '/me/saved',
    settings: {
        index: '/me/settings',
        notifications: '/me/settings/notifications',
        units: '/me/settings/units',
        language: '/me/settings/language',
        offlineData: '/me/settings/offline-data',
        security: '/me/settings/security',
        predictions: '/me/settings/predictions',
    },
    twoFactor: {
        start: '/me/settings/two-factor/start',
        openApp: '/me/settings/two-factor/open-app',
        qr: '/me/settings/two-factor/qr',
        key: '/me/settings/two-factor/key',
        verify: '/me/settings/two-factor/verify',
        backup: '/me/settings/two-factor/backup',
        done: '/me/settings/two-factor/done',
        manage: '/me/settings/two-factor/manage',
        off: '/me/settings/two-factor/off',
    },
    search: '/search',
    recap: (eventSlug: string): Href => `/recap/${eventSlug}`,
    unlock: '/unlock',
    fansVsJudges: (fightId: string, view?: FansVsJudgesView): Href =>
        pathHref(`/fans-vs-judges/${fightId}${view ? `?view=${view}` : ''}`),
    share: (fightId: string): Href => `/share/${fightId}`,
    penalty: {
        intro: '/penalty/intro',
        pick: '/penalty/pick',
        results: '/penalty/results',
        recap: '/penalty/recap',
    },
    wrapped: {
        invite: '/wrapped/invite',
        slide: (slide: number): Href => `/wrapped/${slide}`,
        share: '/wrapped/share',
    },
    signIn: (returnTo?: string): Href =>
        pathHref(withRedirect('/sign-in', returnTo ?? '/')),
    signUp: (returnTo?: string): Href =>
        pathHref(withRedirect('/sign-up', returnTo ?? '/')),
    forgotPassword: '/forgot-password',
    resetPassword: (token: string): Href =>
        pathHref(`/reset-password?token=${encodeURIComponent(token)}`),
    resetPasswordDone: '/reset-password-done',
    verifyEmail: '/verify-email',
    signInCode: '/sign-in-code',
    intro1: '/intro-1',
    intro2: '/intro-2',
    intro3: '/intro-3',
    welcome: '/welcome',
    personalize: '/personalize',
    notifPrime: '/notif-prime',
} as const;
