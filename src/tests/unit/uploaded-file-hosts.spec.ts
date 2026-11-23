import { isAllowedUploadedFileUrl } from '@/features/profile-settings/config/uploaded-file-hosts';

describe('isAllowedUploadedFileUrl', () => {
    it('allows allowlisted Greyball S3 hosts over https', () => {
        expect(
            isAllowedUploadedFileUrl(
                'https://greyball-files.s3.amazonaws.com/avatars/1.png',
            ),
        ).toBe(true);
        expect(
            isAllowedUploadedFileUrl(
                'https://greyball-uploaded-files.s3.amazonaws.com/uploads/1.png',
            ),
        ).toBe(true);
    });

    it('rejects non-allowlisted hosts', () => {
        expect(
            isAllowedUploadedFileUrl('https://evil.example/avatar.png'),
        ).toBe(false);
        expect(
            isAllowedUploadedFileUrl(
                'https://greyball-files.s3.amazonaws.com.evil.example/x.png',
            ),
        ).toBe(false);
        expect(
            isAllowedUploadedFileUrl(
                'https://169.254.169.254/latest/meta-data',
            ),
        ).toBe(false);
    });

    it('rejects non-https protocols', () => {
        expect(
            isAllowedUploadedFileUrl(
                'http://greyball-files.s3.amazonaws.com/x.png',
            ),
        ).toBe(false);
        expect(isAllowedUploadedFileUrl('file:///etc/passwd')).toBe(false);
        expect(isAllowedUploadedFileUrl('javascript:alert(1)')).toBe(false);
    });

    it('rejects malformed and empty values', () => {
        expect(isAllowedUploadedFileUrl('')).toBe(false);
        expect(isAllowedUploadedFileUrl('not-a-url')).toBe(false);
        expect(isAllowedUploadedFileUrl('/avatars/1.png')).toBe(false);
    });
});
