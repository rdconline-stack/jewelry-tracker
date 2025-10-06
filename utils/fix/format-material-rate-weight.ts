export default function (value: number, percent: number, materialRate: number, fixed: number = 0) {
    if (!percent || !value) return;
    const netWeight: number = value * percent / 100;
    const pricePerLi: number = materialRate / 1000;
    return formatCurrency(netWeight * pricePerLi, 'standard', fixed)
}