export default function (
    value: number,
    notation: 'compact' | 'standard' = 'standard',
    maximumFractionDigits: number = 0,
) {
    return Intl.NumberFormat('en-GB', {
        style: 'decimal',
        notation,
        maximumFractionDigits
    }).format(value);
}