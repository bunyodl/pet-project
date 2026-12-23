export type LaunchPlan = 'off' | 'deep-link' | 'intro' | 'home';

interface LaunchFacts {
    onboardingEnabled: boolean;
    initialUrl: string | null;
    introSeen: boolean;
}

const URL_WITH_HOST = /^(?:https?|exps?):\/\/[^/?#]*(.*)$/i;
const APP_SCHEME_URL = /^[a-z][a-z0-9+.-]*:\/\/(.*)$/i;

function opensAPath(url: string | null): boolean {
    const rest = URL_WITH_HOST.exec(url ?? '')?.[1] ?? APP_SCHEME_URL.exec(url ?? '')?.[1];
    return Boolean(rest?.replace(/[?#].*$/, '').replaceAll('/', ''));
}

export function resolveLaunchPlan({
    onboardingEnabled,
    initialUrl,
    introSeen,
}: LaunchFacts): LaunchPlan {
    if (!onboardingEnabled) {
        return 'off';
    }
    if (opensAPath(initialUrl)) {
        return 'deep-link';
    }
    return introSeen ? 'home' : 'intro';
}
