export interface GoogleIdTokenProvider {
    getIdToken(): Promise<string | 'cancelled'>;
}

let provider: GoogleIdTokenProvider | null = null;

export function setGoogleIdTokenProvider(
    next: GoogleIdTokenProvider | null,
): void {
    provider = next;
}

export function getGoogleIdTokenProvider(): GoogleIdTokenProvider | null {
    return provider;
}
