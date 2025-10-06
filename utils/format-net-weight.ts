export default function (value: number, percent: number) {
    if (!percent || !value) return;
    const netWeight: number = value * percent / 100;
    return formatNum(netWeight)
}