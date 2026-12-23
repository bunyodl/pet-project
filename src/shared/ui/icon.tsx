import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import { withUniwind } from 'uniwind';

import { ICON_STROKES } from '@/shared/config/kit/icon';
import { cn } from '@/shared/lib/class-names/cn';
import { IconClassContext, TextClassContext, TextStateContext } from '@/shared/ui/text';

type IconRenderProps = Omit<SvgProps, 'color'> & {
    size?: number;
    color?: string;
    strokeWidth?: number | string;
};

type IconProps = IconRenderProps & {
    as: React.ComponentType<IconRenderProps>;
    className?: string;
    // The kit's two stroke widths; without one the icon keeps its own (2).
    stroke?: keyof typeof ICON_STROKES;
};

function IconImpl({ as: Component, className: _className, ...props }: IconProps) {
    return <Component {...props} />;
}

// `size-*` sets width, `text-*` sets color; explicit size / color props win.
const StyledIcon = withUniwind(IconImpl, {
    size: { fromClassName: 'className', styleProperty: 'width' },
    color: { fromClassName: 'className', styleProperty: 'color' },
});

function Icon({ className, stroke, ...props }: IconProps) {
    const iconClass = React.useContext(IconClassContext);
    const textClass = React.useContext(TextClassContext);
    const state = React.useContext(TextStateContext);

    return (
        <StyledIcon
            data-state={state}
            aria-hidden={props['aria-label'] === undefined}
            strokeWidth={stroke ? ICON_STROKES[stroke] : undefined}
            className={cn('text-foreground size-5', iconClass, textClass, className)}
            {...props}
        />
    );
}

export type { IconProps };
export { Icon };
