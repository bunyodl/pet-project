const AUTHENTICATOR_LENGTH = 6;
const BACKUP_LENGTH = 8;

export function isCodeComplete(code: string, backup: boolean): boolean {
    if (!backup) {
        return code.length === AUTHENTICATOR_LENGTH;
    }
    return code.replace(/[^a-z0-9]/gi, '').length === BACKUP_LENGTH;
}
