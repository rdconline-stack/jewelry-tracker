export const formatNumber = (
    value: number,
    notation: "standard" | "scientific" | "engineering" | "compact" | undefined = "standard",
    fractionDigits: number = 2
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