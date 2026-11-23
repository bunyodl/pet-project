export const ALLOWED_UPLOADED_FILE_HOSTS = [
    'greyball-files.s3.amazonaws.com',
    'greyball-uploaded-files.s3.amazonaws.com',
] as const;

export function isAllowedUploadedFileUrl(value: string): boolean {
    try {
        const parsed = new URL(value);
        if (parsed.protocol !== 'https:') {
            return false;
        }
        return (ALLOWED_UPLOADED_FILE_HOSTS as readonly string[]).includes(
            parsed.hostname.toLowerCase(),
        );
    } catch {
        return false;
    }
}
