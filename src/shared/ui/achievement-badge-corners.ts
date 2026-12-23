interface BadgeCorners {
    borderTopLeftRadius: number;
    borderTopRightRadius: number;
    borderBottomRightRadius: number;
    borderBottomLeftRadius: number;
}

function badgeCorners(big: number, small: number): BadgeCorners {
    return {
        borderTopLeftRadius: big,
        borderTopRightRadius: small,
        borderBottomRightRadius: big,
        borderBottomLeftRadius: small,
    };
}

export { badgeCorners };
