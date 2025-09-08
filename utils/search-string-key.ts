export default function <T>(items: T[], keys: string[], input: string): T[] {
    const query = input.toLowerCase();
    return items.filter(item =>
        keys.some(key => {
            const field = String(item[key as keyof T]);
            return field.toLowerCase().includes(query);
        })
    );
}