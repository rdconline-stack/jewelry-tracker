export default function (
    value: number,
    notation: 'compact' | 'standard' = 'standard',
    maximumFractionDigits: number = 0,
    showPlusSign: boolean = false
) {
    if (value == null) return;

    const formatted = Intl.NumberFormat('en-GB', {
        style: 'decimal',
        notation,
        maximumFractionDigits,
        minimumFractionDigits: maximumFractionDigits,
    }).format(value);

    return showPlusSign && value > 0 ? `+${formatted}` : formatted;
}
