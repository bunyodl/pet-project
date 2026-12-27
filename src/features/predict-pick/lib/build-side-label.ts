import { getLastName } from '@/shared/lib/strings/get-last-name';

export function buildSideLabel(name: string, mine: boolean): string {
    return mine ? `${getLastName(name)} · you` : getLastName(name);
}
