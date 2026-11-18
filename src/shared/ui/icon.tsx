import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import { withUniwind } from 'uniwind';

import {
    IconClassContext,
    TextClassContext,
    TextStateContext,
} from '@/shared/ui/text';
import { cn } from '@/shared/utils/cn';

type IconRenderProps = Omit<SvgProps, 'color'> & {
    size?: number | string;
    color?: string;
    strokeWidth?: number | string;
};

type IconProps = IconRenderProps & {
    as: React.ComponentType<IconRenderProps>;
    className?: string;
};

function IconImpl({
    as: Component,
    className: _className,
    ...props
}: IconProps) {
    return <Component {...props} />;
}

// `size-*` sets width, `text-*` sets color; explicit size / color props win.
const StyledIcon = withUniwind(IconImpl, {
    size: { fromClassName: 'className', styleProperty: 'width' },
    color: { fromClassName: 'className', styleProperty: 'color' },
});

function Icon({ className, ...props }: IconProps) {
    const iconClass = React.useContext(IconClassContext);
    const textClass = React.useContext(TextClassContext);
    const state = React.useContext(TextStateContext);

    return (
        <StyledIcon
            data-state={state}
            aria-hidden={props['aria-label'] === undefined}
            className={cn(
                'text-foreground size-6',
                iconClass,
                textClass,
                className,
            )}
            {...props}
        />
    );
}

export type { IconProps };
export { Icon };
