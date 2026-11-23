export interface PersonalizeSport {
    id: string;
    name: string;
}

export interface PersonalizeOption extends PersonalizeSport {
    initials: string;
}

export interface PersonalizeOptions {
    sports: PersonalizeSport[];
    organizations: PersonalizeOption[];
    fighters: PersonalizeOption[];
    preselected: {
        sports: string[];
        organizations: string[];
        fighters: string[];
    };
}
