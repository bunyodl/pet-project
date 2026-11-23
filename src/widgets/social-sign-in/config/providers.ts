export type SocialProvider = 'apple' | 'google';

export type SocialLabelPrefix = 'Continue with' | 'Sign in with';

export const PROVIDER_NAMES: Record<SocialProvider, string> = {
    apple: 'Apple',
    google: 'Google',
};

export const GOOGLE_LABEL_COLOR = '#1f1f1f';
export const MARK_SIZE = 20;
