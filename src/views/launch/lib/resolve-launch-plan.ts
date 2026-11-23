export type LaunchPlan = 'off' | 'deep-link' | 'intro' | 'home';

type LaunchFacts = {
    onboardingEnabled: boolean;
    initialUrl: string | null;
    introSeen: boolean;
};

// Web and Expo Go addresses carry a host (exp://host:8081); an app scheme's route follows ://.
const HOST_ADDRESS = /^(?:https?|exps?):\/\/[^/?#]*(.*)$/i;
const APP_ADDRESS = /^[a-z][a-z0-9+.-]*:\/\/(.*)$/i;

function opensAPath(url: string | null): boolean {
    const rest =
        HOST_ADDRESS.exec(url ?? '')?.[1] ?? APP_ADDRESS.exec(url ?? '')?.[1];
    return Boolean(rest?.replace(/[?#].*$/, '').replaceAll('/', ''));
}

export function resolveLaunchPlan({
    onboardingEnabled,
    initialUrl,
    introSeen,
}: LaunchFacts): LaunchPlan {
    if (!onboardingEnabled) return 'off';
    if (opensAPath(initialUrl)) return 'deep-link';
    return introSeen ? 'home' : 'intro';
}
