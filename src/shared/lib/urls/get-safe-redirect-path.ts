export function getSafeRedirectPath(redirectParam: string | null) {
    if (!redirectParam) {
        return '/';
    }

    const isInternalPath = redirectParam.startsWith('/');
    const isProtocolRelative =
        redirectParam.startsWith('//') || redirectParam.startsWith('/\\');

    if (!isInternalPath || isProtocolRelative) {
        return '/';
    }

    return redirectParam;
}
