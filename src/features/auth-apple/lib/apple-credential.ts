import type { operations } from '@/shared/api/generated/api.prod';

import type { AppleCredential } from '../types/apple-credential.type';

type SocialSignInBody =
    operations['socialSignIn']['requestBody']['content']['application/json'];
type AppleProviderUser = NonNullable<
    NonNullable<SocialSignInBody['idToken']>['user']
>;

function toProviderUser({
    givenName,
    familyName,
    email,
}: AppleCredential): AppleProviderUser | undefined {
    const user: AppleProviderUser = {};
    if (givenName || familyName) {
        user.name = { firstName: givenName ?? '', lastName: familyName ?? '' };
    }
    if (email) {
        user.email = email;
    }
    return user.name || user.email ? user : undefined;
}

export function toAppleSignInBody(
    token: string,
    credential: AppleCredential,
): SocialSignInBody {
    const user = toProviderUser(credential);
    return {
        provider: 'apple',
        idToken: user ? { token, user } : { token },
    };
}
