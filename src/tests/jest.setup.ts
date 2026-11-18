// Tests talk to the dev API unless a test sets another URL.
process.env.EXPO_PUBLIC_API_URL ??= 'https://dev.api.greyball.com/api/v1';
