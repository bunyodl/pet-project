// Off until the native Google flow exists and the owner switches it on.
// Typed `boolean`, not the literal `false`, so code behind it type-checks.
export const featureFlags: { googleSignIn: boolean } = {
    googleSignIn: false,
};
