import * as React from 'react';

import { Icon } from '@/shared/ui/icon';
import { Spinner } from '@/shared/ui/spinner';

export function hasIconChild(children: React.ReactNode) {
    return React.Children.toArray(children).some(
        child => React.isValidElement(child) && (child.type === Icon || child.type === Spinner),
    );
}
