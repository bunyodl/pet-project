import { resolveLaunchPlan } from '@/views/launch/lib/resolve-launch-plan';

import {
    markIntroSeen,
    readIntroSeen,
} from '@/shared/lib/first-run/intro-seen-storage';

const PLAIN_START = {
    onboardingEnabled: true,
    initialUrl: null,
    introSeen: false,
};

describe('launch plan', () => {
    it('sends a first run to the intro', () => {
        expect(resolveLaunchPlan(PLAIN_START)).toBe('intro');
    });

    it('sends a returning user to home', () => {
        expect(resolveLaunchPlan({ ...PLAIN_START, introSeen: true })).toBe(
            'home',
        );
    });

    it('opens a deep link at once, first run or not', () => {
        const initialUrl = 'greyball://events/gut-check-42';
        expect(resolveLaunchPlan({ ...PLAIN_START, initialUrl })).toBe(
            'deep-link',
        );
    });

    it('does not take the Expo Go start address for a link', () => {
        const initialUrl = 'exp://192.168.1.5:8081';
        expect(resolveLaunchPlan({ ...PLAIN_START, initialUrl })).toBe('intro');
    });

    it('shows no launch or intro while the onboarding flag is off', () => {
        expect(
            resolveLaunchPlan({ ...PLAIN_START, onboardingEnabled: false }),
        ).toBe('off');
    });
});

describe('intro seen flag', () => {
    it('is unset on a new phone and set once the intro is left', async () => {
        expect(await readIntroSeen()).toBe(false);
        await markIntroSeen();
        expect(await readIntroSeen()).toBe(true);
    });
});
