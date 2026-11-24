import { getValidImageSrc } from '@/shared/lib/images/get-valid-image-src';
import { Avatar, AvatarFallback, AvatarImage } from '@/shared/ui/avatar';
import { DateTile } from '@/shared/ui/date-tile';
import { OrgMark } from '@/shared/ui/org-mark';

import type { SearchResult } from '../types/search-result.type';

export function SearchResultLeading({ result }: { result: SearchResult }) {
    if (result.kind === 'events') {
        return <DateTile size="sm" month={result.month} day={result.day} />;
    }
    if (result.kind === 'organizations') {
        return <OrgMark initials={result.initials} className="size-12" />;
    }

    const imageSrc = getValidImageSrc(result.imageUrl);

    return (
        <Avatar className="size-12">
            {imageSrc ? (
                <AvatarImage src={imageSrc} alt={result.title} />
            ) : null}
            <AvatarFallback textClassName="text-body">
                {result.initials}
            </AvatarFallback>
        </Avatar>
    );
}
