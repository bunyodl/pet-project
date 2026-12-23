export interface OrganizationChampion {
    slug: string;
    name: string;
    division: string;
}

export interface OrganizationRosterFighter {
    slug: string;
    name: string;
}

export interface OrganizationRoster {
    champions: OrganizationChampion[];
    roster: OrganizationRosterFighter[];
    fightersCount: number;
    citiesCount: number;
}
