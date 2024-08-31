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
    let format = formatNumber(value, 'compact', 3);
    if (format.includes('M')) {
        let v = formatNumber(parseFloat(format.split('M')[0]) * 1000, 'standard');
        format = `${v}K`;
    }
    format = format.replace('K', ' tl');
    return format;
}
export const removeBlankObj = (obj: any): any => {
    return Object.fromEntries(Object.entries(obj).filter(([_, v]) => v != null));
}