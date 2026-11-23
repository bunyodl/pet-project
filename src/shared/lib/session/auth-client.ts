import {
    isUsernameAvailable,
    listAccounts,
    updateUser,
} from '@/shared/lib/session/auth-account';
import { getSession } from '@/shared/lib/session/auth-get-session';
import {
    changePassword,
    requestPasswordReset,
} from '@/shared/lib/session/auth-password';
import { signInWith } from '@/shared/lib/session/auth-sign-in';
import { signOut } from '@/shared/lib/session/auth-sign-out';
import { signUpWithEmail } from '@/shared/lib/session/auth-sign-up';

export const authClient = {
    signIn: signInWith,
    signUp: { email: signUpWithEmail },
    signOut,
    getSession,
    requestPasswordReset,
    changePassword,
    updateUser,
    isUsernameAvailable,
    listAccounts,
};
