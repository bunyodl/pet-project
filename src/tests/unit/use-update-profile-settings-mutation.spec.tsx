import { act, waitFor } from '@testing-library/react-native';

import { useUpdateProfileSettingsMutation } from '@/features/profile-settings/model/hooks/use-update-profile-settings-mutation';

import { envelope, mockApi } from '@/tests/mocks/mock-api';
import { renderHookWithProviders } from '@/tests/mocks/render-with-providers';

jest.mock('expo-image-picker', () => ({ launchImageLibraryAsync: jest.fn() }));
jest.mock('expo-image-manipulator', () => ({
    ImageManipulator: { manipulate: jest.fn() },
    SaveFormat: { PNG: 'png' },
}));

const FILE_BYTES = new Uint8Array([137, 80, 78, 71]);

// The native file module is absent under Jest: a fake File reading the bytes.
jest.mock('expo-file-system', () => ({
    File: class {
        bytes() {
            return Promise.resolve(new Uint8Array([137, 80, 78, 71]));
        }
    },
}));

const AVATAR = {
    uri: 'file:///cache/me.png',
    name: 'me.png',
    type: 'image/png' as const,
    size: 1024,
};
const UPLOADED_URL =
    'https://greyball-uploaded-files.s3.amazonaws.com/profile/me.png';

function mockUpload(uploadedFileURI: string) {
    // No recording of file-management/files yet.
    return mockApi()
        .on('POST', '/file-management/files', {
            json: envelope({ uploadedFileURI }),
        })
        .on('POST', '/auth/update-user', { json: { status: true } });
}

async function run(
    input: Parameters<
        ReturnType<typeof useUpdateProfileSettingsMutation>['mutateAsync']
    >[0],
) {
    const { result } = await renderHookWithProviders(() =>
        useUpdateProfileSettingsMutation(),
    );
    await act(async () => {
        await result.current.mutateAsync(input).catch(() => undefined);
    });
    return result;
}

describe('useUpdateProfileSettingsMutation', () => {
    afterEach(() => jest.restoreAllMocks());

    it('sends the changed fields alone to update-user, with no upload', async () => {
        const api = mockUpload(UPLOADED_URL);

        await run({ name: 'New Name', username: 'new_name' });

        expect(api.callsTo('POST', '/file-management/files')).toHaveLength(0);
        const calls = api.callsTo('POST', '/auth/update-user');
        expect(calls).toHaveLength(1);
        expect(calls[0]?.body).toEqual({
            name: 'New Name',
            username: 'new_name',
        });
    });

    it('uploads the avatar, then saves the returned URL', async () => {
        const append = jest.spyOn(FormData.prototype, 'append');
        const api = mockUpload(UPLOADED_URL);

        await run({ avatar: AVATAR });

        const upload = api.callsTo('POST', '/file-management/files')[0];
        expect(upload?.body).toBeInstanceOf(FormData);
        const filePart = append.mock.calls.find(
            ([name]) => name === 'file',
        )?.[1];
        expect(filePart).toEqual({
            name: 'me.png',
            type: 'image/png',
            bytes: expect.any(Function),
        });
        expect(
            await (filePart as { bytes(): Promise<Uint8Array> }).bytes(),
        ).toEqual(FILE_BYTES);
        expect(append).toHaveBeenCalledWith('destination', 'profile');
        expect(api.callsTo('POST', '/auth/update-user')[0]?.body).toEqual({
            image: UPLOADED_URL,
        });
    });

    it('refuses an uploaded URL on a foreign host and saves nothing', async () => {
        const api = mockUpload('https://evil.example/profile/me.png');

        const mutation = await run({ avatar: AVATAR });

        await waitFor(() =>
            expect(mutation.current.error?.message).toBe(
                'We could not process your profile picture. Please try uploading it again.',
            ),
        );
        expect(api.callsTo('POST', '/auth/update-user')).toHaveLength(0);
    });

    it('names the username field when the name is taken', async () => {
        mockApi().on('POST', '/auth/update-user', {
            status: 400,
            json: { code: 'USERNAME_IS_ALREADY_TAKEN', message: 'Taken' },
        });

        const mutation = await run({ username: 'taken' });

        await waitFor(() =>
            expect(mutation.current.error).toMatchObject({
                message: 'That username is taken.',
                field: 'username',
            }),
        );
    });
});
