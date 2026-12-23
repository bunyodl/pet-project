import {
    LOCKED_MESSAGE,
    WRONG_BACKUP_MESSAGE,
    WRONG_CODE_MESSAGE,
} from '../config/sign-in-code-copy';

interface CodeErrorInput {
    locked: boolean;
    wrong: boolean;
    backup: boolean;
}

export function codeError({ locked, wrong, backup }: CodeErrorInput): string | undefined {
    if (locked) {
        return LOCKED_MESSAGE;
    }
    if (!wrong) {
        return undefined;
    }
    return backup ? WRONG_BACKUP_MESSAGE : WRONG_CODE_MESSAGE;
}
