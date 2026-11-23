export type FilterSort = 'soonest' | 'followed';
export type FilterStatus = 'scheduled' | 'finished';

export interface FilterSheetValue {
    sort: FilterSort;
    organizationId: number | null;
    regionId: number | null;
}
