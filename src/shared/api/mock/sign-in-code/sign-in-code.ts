export type SignInCodeKind = 'authenticator' | 'backup';

export type SignInCodeCheck =
    | { status: 'accepted' }
    | { status: 'wrong' }
    | { status: 'locked'; until: number };

export interface PendingSignIn {
    identifier: string;
    resume: () => Promise<boolean>;
}
