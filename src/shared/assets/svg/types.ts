import type { ReactElement } from 'react';
import type { SvgProps } from 'react-native-svg';

export type SvgAssetProps = Omit<SvgProps, 'width' | 'height'> & {
    width?: number;
    height?: number;
    'aria-label'?: string;
};

export type SvgAsset = (props: SvgAssetProps) => ReactElement;

export function svgAssetProps(
    { width, height, 'aria-label': label, ...rest }: SvgAssetProps,
    w: number,
    h: number,
    viewBox = `0 0 ${w} ${h}`,
): SvgProps {
    let outWidth = w;
    let outHeight = h;
    if (width !== undefined && height !== undefined) {
        outWidth = width;
        outHeight = height;
    } else if (width !== undefined) {
        outWidth = width;
        outHeight = (width * h) / w;
    } else if (height !== undefined) {
        outWidth = (height * w) / h;
        outHeight = height;
    }
    return {
        ...rest,
        width: outWidth,
        height: outHeight,
        viewBox,
        ...(label
            ? { 'aria-label': label, role: 'img' }
            : { 'aria-hidden': true }),
    };
}
