import type { UserDetails } from '@/entities/user';

import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';

import type { WrappedUser } from '../types/wrapped-story.type';

export function toWrappedUser(user: UserDetails): WrappedUser {
    return {
        id: user.id,
        name: user.name,
        initials: initialsFormatter(user.name),
        image: user.image ?? null,
    };
}
