/*
 * The one fetch the session module and the authenticated client use. On SDK
 * 58 the global `fetch` is `expo/fetch` (node_modules/expo/src/winter/
 * runtime.native.ts); on both platforms it keeps the platform cookie jar out
 * for `credentials: 'omit'`, sends a hand-set `Cookie` header, and shows
 * `Set-Cookie` to JS as one comma-joined string (see GM-011a Verification).
 * The global is looked up per call because tests replace it.
 */
export const sessionFetch: typeof fetch = (input, init) =>
    globalThis.fetch(input, init);
