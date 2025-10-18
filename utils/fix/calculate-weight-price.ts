export default function (weight: number, percent: number, materialRate: number, fixed: number = 0) {
    if (!percent || !weight) return;
    const pricePerLi: number = materialRate / 1000;
    return calculateNetWeight(weight, percent) * pricePerLi
}