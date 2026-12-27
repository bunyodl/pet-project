import { FollowAction, type FollowGuard } from '@/features/follow';

import { entityHref } from '@/shared/config/entity-href';
import { ListRow } from '@/shared/ui/list-row';

import type { ExploreOrganizationItem } from '../types/explore-organizations.type';
import { OrganizationLogo } from './organization-logo';

interface ExploreOrganizationRowProps {
    organization: ExploreOrganizationItem;
    guard: FollowGuard;
}

export function ExploreOrganizationRow({ organization, guard }: ExploreOrganizationRowProps) {
    return (
        <ListRow
            href={entityHref.organization(organization.slug)}
            leading={
                <OrganizationLogo
                    initials={organization.initials}
                    logoUri={organization.logoUri}
                    name={organization.name}
                />
            }
            title={organization.name}
            meta={organization.meta}
            trailing={
                <FollowAction
                    key={organization.slug}
                    kind="organization"
                    slug={organization.slug}
                    name={organization.name}
                    meta={organization.meta}
                    avatarUri={organization.logoUri}
                    size="list"
                    guard={guard}
                />
            }
            className="border-border rounded-xl border p-3.5"
        />
    );
}
