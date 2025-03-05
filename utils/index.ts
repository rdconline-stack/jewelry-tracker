export const formatNumber = (
    value: number,
    notation: "standard" | "scientific" | "engineering" | "compact" | undefined = "standard",
    fractionDigits: number = 1
) => {
    return Intl.NumberFormat('en-GB', {
        notation: notation,
        maximumFractionDigits: fractionDigits
    }).format(value)
};
export const formatWeight = (value: number) => {
    if (value < 1000000) {
        return formatNumber(value, 'compact', 2).replace('K', ' TL');
    }
    return formatNumber(value, 'compact', 2).replace('M', 'K-TL');
}
export const removeBlankObj = (obj: any): any => {
    return Object.fromEntries(Object.entries(obj).filter(([_, v]) => v != null));
}

export const colorPercent = (percent: number) => {
    if (percent >= 100) {
        return '#388E3C';
    }
    if (percent > 80) {
        return '#304FFE';
    }
    if (percent > 65) {
        return '#039BE5';
    }
    if (percent > 50) {
        return '#81D4FA';
    }
    if (percent > 40) {
        return '#E65100';
    }
    if (percent > 30) {
        return '#FB8C00';
    }
    return '#FF0000';
}