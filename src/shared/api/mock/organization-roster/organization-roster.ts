export type OrganizationChampion = {
    slug: string;
    name: string;
    division: string;
};

export type OrganizationRosterFighter = {
    slug: string;
    name: string;
};

export type OrganizationRoster = {
    champions: OrganizationChampion[];
    roster: OrganizationRosterFighter[];
    fightersCount: number;
    citiesCount: number;
};
