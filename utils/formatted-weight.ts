export default function (value: number, overLimitLabel = 'លើស⚠'): string | undefined {
    if (!Number.isFinite(value)) return;
    return Math.round(value) < 0 ? `${overLimitLabel} ${formatNum(Math.abs(value))}` : formatNum(value);
}