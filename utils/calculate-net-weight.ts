export default function (weightValue: number, percent: number) {
    if (!weightValue || !percent) return;
    return weightValue * percent / 100;
}