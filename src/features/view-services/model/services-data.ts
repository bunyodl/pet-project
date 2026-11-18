export interface Service {
    id: string;
    title: string;
    subtitle: string;
    icon: string;
}

export const servicesData: Service[] = [
    {
        id: 'athletes',
        title: 'Athletes',
        subtitle:
            'Submit updates or new information for your profile, or add details about unlisted matches.',
        icon: 'users',
    },
    {
        id: 'event-organizers',
        title: 'Event Organizers',
        subtitle:
            'Submit revised event line-up details, event outcomes, and any additional information.',
        icon: 'trophy',
    },
    {
        id: 'coaches',
        title: 'Coaches',
        subtitle:
            'Add your coach to the platform or update your training affiliations.',
        icon: 'whistle',
    },
    {
        id: 'platform-members',
        title: 'Platform Members',
        subtitle:
            'Support for account access, site errors, moderation issues or feedback.',
        icon: 'monitor',
    },
    {
        id: 'miscellaneous',
        title: 'Miscellaneous',
        subtitle:
            'Inquiries about ads, collaborations, media requests, or any other questions you have.',
        icon: 'megaphone',
    },
];
