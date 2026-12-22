import { useFightersQuery } from './use-fighters-query';

export function useFightersTotal() {
    return useFightersQuery().total;
}
