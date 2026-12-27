import type { FollowedItem } from '@/shared/api/mock/follow/follow';
import { entityHref } from '@/shared/config/entity-href';
import { initialsFormatter } from '@/shared/lib/strings/initials-formatter';
import { ListRow } from '@/shared/ui/list-row';
import { OrgMark } from '@/shared/ui/org-mark';

import { KIND_TAG } from '../config/profile-lists-config';
import { useOrganizationMeta } from '../model/hooks/use-organization-meta';
import { KindTag } from './kind-tag';

export function FollowedOrganizationRow({ item }: { item: FollowedItem }) {
    const meta = useOrganizationMeta(item.slug, item.meta);

    return (
        <ListRow
            href={entityHref.organization(item.slug)}
            leading={
                <OrgMark
                    initials={initialsFormatter(item.name)}
                    className="size-12"
                    textClassName="text-body-sm"
                    aria-hidden
                />
            }
            title={item.name}
            meta={meta}
            trailing={<KindTag label={KIND_TAG.organization} />}
        />
    );
}
