export default function (
    value: number,
    notation: 'compact' | 'standard' = 'standard',
    maximumFractionDigits: number = 0,
) {
    return Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        maximumFractionDigits,
        notation
    }).format(value);
}