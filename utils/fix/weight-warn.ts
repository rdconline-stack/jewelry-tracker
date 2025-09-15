export default function (weightInit: number, weightLoss: number): boolean {
    const validateRange = [
        {max: 5, init: 100},
        {max: 10, init: 250},
        {max: 15, init: 600},
        {max: 30, init: 1000},
        {max: 50, init: 1500},
        {max: 70, init: 3000},
    ];
    if (weightLoss > 100) return true;
    else {
        for (const range of validateRange) {
            if (weightInit <= range.init) {
                return (weightLoss > range.max);
            }
        }
    }
}
