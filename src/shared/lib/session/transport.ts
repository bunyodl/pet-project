// On SDK 58 the global `fetch` is `expo/fetch`: it keeps the platform cookie jar out for `credentials: 'omit'`
// and shows `Set-Cookie` to JS as one comma-joined string. Looked up per call because tests replace it.
export const sessionFetch: typeof fetch = (input, init) =>
    globalThis.fetch(input, init);
