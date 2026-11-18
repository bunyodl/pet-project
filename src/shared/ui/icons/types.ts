import type { SvgProps } from 'react-native-svg';

/** `size` is the width; the height follows the viewBox ratio. */
export type IconProps = Omit<SvgProps, 'width' | 'height' | 'color'> & {
    size?: number;
    color?: string;
};
