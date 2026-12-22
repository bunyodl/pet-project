export function formatCodesLeft(count: number): string {
    return `Authenticator app · ${count} backup ${count === 1 ? 'code' : 'codes'} left`;
}
