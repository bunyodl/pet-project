import type { OrganizationRoster } from '@/shared/api/mock/organization-roster/organization-roster';

export const organizationRosterData: OrganizationRoster = {
    champions: [
        {
            slug: 'marco-reyes',
            name: 'Marco Reyes',
            division: 'Lightweight · 2 defenses',
        },
        {
            slug: 'aliya-nurlanova',
            name: 'Aliya Nurlanova',
            division: 'Women’s Flyweight · Undefeated',
        },
        {
            slug: 'dmitri-volkov',
            name: 'Dmitri Volkov',
            division: 'Welterweight · 1 defense',
        },
    ],
    roster: [
        { slug: 'marco-reyes', name: 'Marco Reyes' },
        { slug: 'daniel-okafor', name: 'Daniel Okafor' },
        { slug: 'rosa-castillo', name: 'Rosa Castillo' },
        { slug: 'chris-bauer', name: 'Chris Bauer' },
        { slug: 'kenji-mori', name: 'Kenji Mori' },
    ],
    fightersCount: 310,
    citiesCount: 6,
};
