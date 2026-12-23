export type AuthGateIntent =
    | { kind: 'save-event'; eventName: string }
    | { kind: 'follow-fighter'; name: string }
    | { kind: 'follow-organization'; name: string }
    | { kind: 'remind' }
    | { kind: 'predict' };

export interface AuthGateCopy {
    title: string;
    body: string;
    signUpLabel: string;
    signInLabel: string;
    dismissLabel: string;
}

const SAVE_BUTTONS = {
    signUpLabel: 'Create Account',
    signInLabel: 'I Have an Account',
    dismissLabel: 'Keep Browsing as Guest',
};

const FOLLOW_BUTTONS = {
    signUpLabel: 'Create Free Account',
    signInLabel: 'Sign In',
    dismissLabel: 'Not Now',
};

export function getAuthGateCopy(intent: AuthGateIntent): AuthGateCopy {
    switch (intent.kind) {
        case 'save-event':
            return {
                ...SAVE_BUTTONS,
                title: `Save ${intent.eventName}`,
                body: 'A free account keeps your saved events and followed fighters on every device, and lets you predict every bout on this card.',
            };
        case 'follow-fighter':
            return {
                ...FOLLOW_BUTTONS,
                title: `Follow ${intent.name}`,
                body: 'Sign up free to follow their fights, see their news first on your Home feed and predict their next bout.',
            };
        case 'follow-organization':
            return {
                ...FOLLOW_BUTTONS,
                title: `Follow ${intent.name}`,
                body: 'Sign up free to follow their events and get notified when they announce new ones.',
            };
        case 'remind':
            return {
                ...SAVE_BUTTONS,
                title: 'Set a Reminder',
                body: 'A free account keeps your reminders and saved events on every device.',
            };
        case 'predict':
            return {
                signUpLabel: 'Create Account',
                signInLabel: 'Email Sign In',
                dismissLabel: 'Keep Browsing as Guest',
                title: 'Sign In to Lock It In',
                body: "Free account. Earn XP when you're right, climb the leaderboard and collect medals.",
            };
    }
}
