export default function (arrays: any[], key: string): number {
    return arrays.map((arr: any) => arr[key]).reduce((a, b) => a + b, 0);
}