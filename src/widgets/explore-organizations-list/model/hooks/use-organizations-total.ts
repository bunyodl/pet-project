import { useOrganizationsQuery } from './use-organizations-query';

export function useOrganizationsTotal() {
    return useOrganizationsQuery().total;
}
