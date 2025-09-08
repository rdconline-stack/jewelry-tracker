export default function (arrays: any[], keys: string[]):number {
    if (!Array.isArray(arrays)) return 0;
    let sum = 0;
    keys.forEach((key: string) => {
        sum += arrays.reduce((acc, obj) => acc + (Number(obj[key]) || 0), 0);
    })
    return sum;
}