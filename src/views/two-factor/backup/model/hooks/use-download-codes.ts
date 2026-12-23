import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

import { BACKUP_FILE_NAME } from '@/views/two-factor/backup/config/backup-file';

import { showToast } from '@/shared/ui/show-toast';

export function useDownloadCodes() {
    return async (codes: string[]) => {
        if (!(await Sharing.isAvailableAsync())) {
            showToast({
                message: 'This phone can’t save files. Copy the codes instead.',
                tone: 'loss',
            });
            return;
        }
        const file = new File(Paths.cache, BACKUP_FILE_NAME);
        try {
            file.create({ overwrite: true });
            await file.write(codes.join('\n'));
            await Sharing.shareAsync(file.uri, { mimeType: 'text/plain' });
        } catch {
            showToast({ message: 'Couldn’t save the file. Try again.', tone: 'loss' });
        } finally {
            if (file.exists) {
                file.delete();
            }
        }
    };
}
