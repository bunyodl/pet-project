import { requireOnline } from '@/shared/lib/offline/require-online';

export function useOnlineAction<TArgs extends unknown[]>(
    action: (...args: TArgs) => void,
): (...args: TArgs) => void {
    return (...args) => {
        if (requireOnline()) {
            action(...args);
        }
    };
}
