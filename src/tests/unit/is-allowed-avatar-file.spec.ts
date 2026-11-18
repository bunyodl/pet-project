import { isAllowedAvatarFile } from '@/features/profile-settings/lib/is-allowed-avatar-file';

// The upload rule: SVG and markup never go to the bucket, whatever the name
// or the declared type says.
describe('isAllowedAvatarFile', () => {
    it('accepts an allowed type', () => {
        expect(isAllowedAvatarFile({ name: 'me.png', type: 'image/png' })).toBe(
            true,
        );
    });

    it('lets the extension decide when no usable type is declared', () => {
        expect(
            isAllowedAvatarFile({
                name: 'me.png',
                type: 'application/octet-stream',
            }),
        ).toBe(true);
        expect(isAllowedAvatarFile({ name: 'me.png', type: '' })).toBe(true);
    });

    it.each([
        ['image/svg+xml', 'me.png'],
        ['text/html', 'me.png'],
        ['image/png', 'me.svg'],
        ['image/png', 'me.html'],
        ['application/octet-stream', 'me.svg'],
        ['', 'me.xml'],
    ])('refuses markup (type "%s", name "%s")', (type, name) => {
        expect(isAllowedAvatarFile({ name, type })).toBe(false);
    });

    it('refuses a declared type that contradicts an allowed extension', () => {
        expect(
            isAllowedAvatarFile({ name: 'me.png', type: 'text/plain' }),
        ).toBe(false);
    });
});
