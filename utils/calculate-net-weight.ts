export default function (weightValue: number, percent: number): number {
    if (!weightValue || !percent) return 0;
    return weightValue * percent / 100;
}