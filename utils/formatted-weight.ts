export default function (value: number, underLimitLabel = false, overLimitLabel = 'លើស⚠'): string | undefined {
    if (!Number.isFinite(value)) return;
    return Math.round(value) < 0 ? `${overLimitLabel} ${formatNum(Math.abs(value))}` : underLimitLabel && value > 0 ? '(បាត់) ' + formatNum(Math.abs(value)) : formatNum(Math.abs(value));
}