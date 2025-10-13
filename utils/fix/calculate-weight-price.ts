export default function (value: number, percent: number, materialRate: number, fixed: number = 0) {
    if (!percent || !value) return;
    const pricePerLi: number = materialRate / 1000;
    return calculateNetWeight(value, percent) * pricePerLi
}