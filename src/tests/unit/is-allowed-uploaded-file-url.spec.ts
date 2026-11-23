import { isAllowedUploadedFileUrl } from '@/features/profile-settings/config/uploaded-file-hosts';

describe('isAllowedUploadedFileUrl', () => {
    it('accepts https URLs from allowed Greyball S3 hosts', () => {
        expect(
            isAllowedUploadedFileUrl(
                'https://greyball-uploaded-files.s3.amazonaws.com/avatars/1.png',
            ),
        ).toBe(true);
        expect(
            isAllowedUploadedFileUrl(
                'https://greyball-files.s3.amazonaws.com/assets/logo.png',
            ),
        ).toBe(true);
    });

    it('rejects non-https URLs', () => {
        expect(
            isAllowedUploadedFileUrl(
                'http://greyball-uploaded-files.s3.amazonaws.com/avatars/1.png',
            ),
        ).toBe(false);
    });

    it('rejects external hosts', () => {
        expect(isAllowedUploadedFileUrl('https://evil.com/avatar.png')).toBe(
            false,
        );
    });

    it('rejects invalid URLs', () => {
        expect(isAllowedUploadedFileUrl('not-a-url')).toBe(false);
    });
});
