import type { ContactSubject } from '../../model/schemas/contact-form.schema';

export const subjectToSingularMap: Record<ContactSubject, string> = {
    athletes: 'athlete',
    organizations: 'organization',
    events: 'event',
    other: 'other',
};
