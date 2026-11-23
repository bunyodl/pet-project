import type {
    PersonalizeOption,
    PersonalizeOptions,
    PersonalizeSport,
} from '@/shared/api/mock/personalize/personalize';

function option(id: string, name: string, initials: string): PersonalizeOption {
    return { id, name, initials };
}

function sport(id: string, name: string): PersonalizeSport {
    return { id, name };
}

export const personalizeData: PersonalizeOptions = {
    sports: [
        sport('mma', 'MMA'),
        sport('boxing', 'Boxing'),
        sport('muay-thai', 'Muay Thai'),
        sport('kickboxing', 'Kickboxing'),
        sport('bjj', 'BJJ'),
        sport('wrestling', 'Wrestling'),
    ],
    organizations: [
        option('gut-check', 'Gut Check', 'GC'),
        option('stellar-fights', 'Stellar Fights', 'SF'),
        option('apex-combat-league', 'Apex Combat League', 'AC'),
        option('northern-warriors-mma', 'Northern Warriors MMA', 'NW'),
    ],
    fighters: [
        option('marco-reyes', 'Marco Reyes', 'MR'),
        option('daniel-okafor', 'Daniel Okafor', 'DO'),
        option('aliya-nurlanova', 'Aliya Nurlanova', 'AN'),
        option('sara-lindqvist', 'Sara Lindqvist', 'SL'),
        option('tomas-aguilar', 'Tomás Aguilar', 'TA'),
        option('dmitri-volkov', 'Dmitri Volkov', 'DV'),
        option('rosa-castillo', 'Rosa Castillo', 'RC'),
        option('kenji-mori', 'Kenji Mori', 'KM'),
    ],
    preselected: {
        sports: ['mma'],
        organizations: ['gut-check'],
        fighters: ['marco-reyes'],
    },
};
